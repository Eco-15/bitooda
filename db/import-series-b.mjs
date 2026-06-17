// File-driven, idempotent import of the BitOoda Series B investor tracker.
// Reads the CSV (no hard-coded data); investors imported UNSTAGED (stage=NULL),
// contacts linked via people.investor_id, contacted date logged as an activity.
// Run: node db/import-series-b.mjs ["/path/to.csv"]   (aborts if investors exist)
import { readFileSync } from "node:fs";
import { Client } from "pg";

const CSV_PATH = process.argv[2] || "/Users/eliyahuc/Downloads/BitOoda Series B Investor Tracker(Investor Tracker) (1).csv";
const SOURCE = "Series B import";

// Column layout (0-based): 1=#, 2=Investors, 3=Contacted, 5=Primary Contact(s), 6=Role/Notes, 7=Email(s), 8=Status
const COL = { num: 1, name: 2, contacted: 3, contacts: 5, role: 6, emails: 7, status: 8 };

const STRATEGIC = new Set(["Coinbase", "ICE", "Nasdaq", "Kraken", "Tradeweb", "Bullish", "Laser Digital", "Fidelity", "Franklin Templeton", "Aleo"]);
const ANGEL = new Set(["David Wender"]);
const kindFor = (name) => (STRATEGIC.has(name) ? "strategic" : ANGEL.has(name) ? "angel" : "vc");

function parseCSV(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}
const clean = (s) => (s || "").trim();

// Pair a contact name to the best-matching email (handles reversed/﻿misordered lists).
function matchEmail(name, emails, idx) {
  const parts = name.toLowerCase().split(/\s+/).filter((p) => p.length >= 3);
  for (const e of emails) {
    const lp = e.split("@")[0].toLowerCase();
    if (parts.some((p) => lp.includes(p))) return e;
  }
  return emails[idx] ?? null;
}

const rows = parseCSV(readFileSync(CSV_PATH, "utf8")).filter((r) => /^\d+$/.test(clean(r[COL.num])) && clean(r[COL.name]));

const url =
  process.env.DATABASE_URL ||
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n").map((l) => l.match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/)).find(Boolean)?.[1]?.trim();
const db = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });

let imported = 0, people = 0;
try {
  await db.connect();
  if ((await db.query(`select count(*)::int n from investors`)).rows[0].n > 0) {
    console.log("Investors already present — aborting (idempotent).");
    process.exit(0);
  }
  const owner = (await db.query(`select id from accounts where lower(email)='ecohen@bitooda.io'`)).rows[0]?.id ?? null;

  for (const r of rows) {
    const name = clean(r[COL.name]);
    const role = clean(r[COL.role]) || null;
    const names = clean(r[COL.contacts]).split(",").map(clean).filter(Boolean);
    const emails = clean(r[COL.emails]).split(";").map(clean).filter(Boolean);

    const inv = (await db.query(
      `insert into investors (name, firm, kind, stage, notes, owner_account_id) values ($1,$1,$2,null,$3,$4) returning id`,
      [name, kindFor(name), role, owner]
    )).rows[0].id;

    let leadId = null;
    for (let i = 0; i < names.length; i++) {
      const pid = (await db.query(
        `insert into people (full_name, email, title, investor_id, source) values ($1,$2,$3,$4,$5) returning id`,
        [names[i], matchEmail(names[i], emails, i), names.length === 1 ? role : null, inv, SOURCE]
      )).rows[0].id;
      if (!leadId) leadId = pid;
      people++;
    }
    if (leadId) await db.query(`update investors set lead_person_id=$2 where id=$1`, [inv, leadId]);

    const body = `First contacted ${clean(r[COL.contacted]) || "—"}.${clean(r[COL.status]) ? " " + clean(r[COL.status]) : ""}`;
    await db.query(
      `insert into activities (kind, body, related_type, related_id, actor_account_id) values ('note',$1,'investor',$2,$3)`,
      [body, inv, owner]
    );
    imported++;
  }
  console.log(`✓ imported ${imported} investors, ${people} contacts from ${CSV_PATH.split("/").pop()}.`);
} catch (e) {
  console.error("✗ import failed:", e.code, e.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
