// Promote an account to admin (team member) so they can access /desk.
// Usage: node db/promote-admin.mjs you@example.com
import { readFileSync } from "node:fs";
import { Client } from "pg";

const url =
  process.env.DATABASE_URL ||
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n")
    .map((l) => l.match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/))
    .find(Boolean)?.[1]
    ?.trim();

const email = process.argv[2];
if (!email) {
  console.error("usage: node db/promote-admin.mjs <email>");
  process.exit(1);
}

const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
try {
  await client.connect();
  const { rows } = await client.query(
    `update accounts set role = 'admin', status = 'onboarded'
     where lower(email) = lower($1)
     returning id, email, role, status`,
    [email]
  );
  if (rows.length === 0) {
    console.error(`No account with email ${email}. Sign in once first to create it.`);
    process.exitCode = 1;
  } else {
    console.log("✓ promoted:", JSON.stringify(rows[0]));
  }
} catch (err) {
  console.error("✗ failed:", err.code, err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
