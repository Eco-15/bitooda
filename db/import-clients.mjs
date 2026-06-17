// One-off, idempotent import of the Client Outreach CRM into companies + people.
// Companies are grouped by EMAIL DOMAIN (the Company column is offset/unreliable);
// the raw Company label is preserved on each person. Metadata -> tags; Activity
// Notes -> an activity. Run: node db/import-clients.mjs ["/path/to.csv"]
import { readFileSync } from "node:fs";
import { Client } from "pg";

const CSV_PATH = process.argv[2] || "/Users/eliyahuc/Downloads/Client Outreach (3) Enriched.csv";
const SOURCE = "Client Outreach import";

// --- robust CSV parser (quoted fields, embedded commas/newlines, "" escapes) ---
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else q = false;
      } else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const slug = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const clean = (s) => (s || "").trim();
const emailDomain = (e) => (e && e.includes("@") ? clean(e.split("@").pop()).toLowerCase() : "");

const rows = parseCSV(readFileSync(CSV_PATH, "utf8"));
const header = rows.shift(); // Company,First,Last,Notes,Title,Email,Activity Notes,Category,Interest,Subscription,Flags,Company Domain,LinkedIn URL
const C = { company: 0, first: 1, last: 2, notes: 3, title: 4, email: 5, activity: 6, category: 7, interest: 8, subscription: 9, flags: 10, domain: 11, linkedin: 12 };

// Map slug(company-label) -> nicest label, to recover good names for domains.
const labelBySlug = new Map();
for (const r of rows) {
  const label = clean(r[C.company]);
  if (label) {
    const s = slug(label);
    if (s && (!labelBySlug.has(s) || label.length < labelBySlug.get(s).length)) labelBySlug.set(s, label);
  }
}
function nameForDomain(domain) {
  const first = domain.split(".")[0];
  const s = slug(first);
  if (labelBySlug.has(s)) return labelBySlug.get(s);
  if (s.length >= 5) {
    let best = null;
    for (const [ls, label] of labelBySlug) {
      if (ls.startsWith(s) || s.startsWith(ls)) if (!best || label.length < best.length) best = label;
    }
    if (best) return best;
  }
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : domain;
}

function tagsFor(r) {
  const out = [];
  const add = (v) => { const t = clean(v); if (t && t.length <= 60 && !out.includes(t)) out.push(t); };
  add(r[C.category]);
  add(r[C.interest]);
  for (const s of clean(r[C.subscription]).split(",")) add(s);
  add(r[C.flags]);
  return out;
}

const url =
  process.env.DATABASE_URL ||
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n").map((l) => l.match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/)).find(Boolean)?.[1]?.trim();
const db = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });

let companies = 0, people = 0, activities = 0, skipped = 0;
try {
  await db.connect();

  const already = await db.query(`select count(*)::int n from people where source = $1`, [SOURCE]);
  if (already.rows[0].n > 0) {
    console.log(`Already imported (${already.rows[0].n} people with source='${SOURCE}'). Aborting.`);
    process.exit(0);
  }

  const owner = (await db.query(`select id from accounts where lower(email)='ecohen@bitooda.io'`)).rows[0]?.id ?? null;
  const seenEmails = new Set(
    (await db.query(`select lower(email) e from people where email is not null`)).rows.map((r) => r.e)
  );

  const companyByKey = new Map(); // key -> id
  async function ensureCompany(key, name, domain) {
    if (companyByKey.has(key)) return companyByKey.get(key);
    const { rows: cr } = await db.query(
      `insert into companies (name, domain, kind) values ($1, $2, 'prospect') returning id`,
      [name, domain || null]
    );
    companyByKey.set(key, cr[0].id);
    companies++;
    return cr[0].id;
  }

  let i = 0;
  for (const r of rows) {
    i++;
    if (i % 250 === 0) console.log(`  …${i}/${rows.length}`);
    const label = clean(r[C.company]);
    const email = clean(r[C.email]);
    const domain = clean(r[C.domain]).toLowerCase() || emailDomain(email);
    const name = clean(`${clean(r[C.first])} ${clean(r[C.last])}`);
    const hasPerson = !!(name || email);

    // Resolve company: domain-grouped, else fall back to the label only if a person needs it.
    let companyId = null;
    if (domain) companyId = await ensureCompany(`d:${domain}`, nameForDomain(domain), domain);
    else if (hasPerson && label) companyId = await ensureCompany(`l:${slug(label)}`, label, null);

    if (!hasPerson) { skipped++; continue; }
    if (email && seenEmails.has(email.toLowerCase())) { skipped++; continue; }

    const noteParts = [];
    if (clean(r[C.notes])) noteParts.push(clean(r[C.notes]));
    if (label) noteParts.push(`[CSV company label: ${label}]`);
    if (clean(r[C.linkedin])) noteParts.push(`LinkedIn: ${clean(r[C.linkedin])}`);

    const { rows: pr } = await db.query(
      `insert into people (full_name, email, title, company_id, tags, source, notes)
       values ($1, $2, $3, $4, $5, $6, $7) returning id`,
      [name || email, email || null, clean(r[C.title]) || null, companyId, tagsFor(r), SOURCE, noteParts.join("\n") || null]
    );
    const pid = pr[0].id;
    people++;
    if (email) seenEmails.add(email.toLowerCase());

    const act = clean(r[C.activity]);
    if (act) {
      await db.query(
        `insert into activities (kind, body, related_type, related_id, actor_account_id) values ('note',$1,'person',$2,$3)`,
        [act, pid, owner]
      );
      activities++;
    }
  }
  console.log(`✓ imported ${companies} companies, ${people} people, ${activities} activities; skipped ${skipped} rows.`);
} catch (e) {
  console.error("✗ import failed:", e.code, e.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
