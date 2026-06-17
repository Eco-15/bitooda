import "server-only";
import { Pool, type QueryResult, type QueryResultRow } from "pg";

// Lazy pg Pool — created on first query, never at build/import time.
// Replaces the Supabase server client (lib/supabase-server.ts) for the KYC backend.
// Required env: DATABASE_URL (see KYC_ONBOARDING_PLAN.md).
let pool: Pool | null = null;

export function getPool(): Pool {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set (see KYC_ONBOARDING_PLAN.md).");
  }
  pool = new Pool({
    connectionString,
    // Azure Postgres requires TLS; the connection string uses sslmode=require.
    ssl: connectionString.includes("localhost") ? false : { rejectUnauthorized: false },
  });
  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params as unknown[] | undefined);
}
