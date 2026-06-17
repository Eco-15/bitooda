// Idempotent schema loader. Runs db/schema.sql against DATABASE_URL.
// Usage: node db/migrate.mjs   (reads DATABASE_URL from env or .env.local)
import { readFileSync } from "node:fs";
import { Client } from "pg";

function resolveDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  try {
    const txt = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
    for (const line of txt.split("\n")) {
      const m = line.match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/);
      if (m) return m[1].trim();
    }
  } catch {
    /* no .env.local */
  }
  return null;
}

const url = resolveDatabaseUrl();
if (!url) {
  console.error("DATABASE_URL not set (checked env + .env.local).");
  process.exit(1);
}

const sql = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");
const client = new Client({
  connectionString: url,
  ssl: { rejectUnauthorized: false },
});

try {
  await client.connect();
  await client.query(sql);
  const { rows } = await client.query(
    "select table_name from information_schema.tables where table_schema = 'public' order by table_name"
  );
  console.log("✓ Schema loaded. Public tables:", rows.map((r) => r.table_name).join(", "));
} catch (err) {
  console.error("✗ Migration failed.");
  console.error("  code:", err.code);
  console.error("  message:", JSON.stringify(err.message));
  if (err.stack) console.error(err.stack);
  process.exitCode = 1;
} finally {
  await client.end();
}
