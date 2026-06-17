import "server-only";
import { query } from "@/lib/db";

export type AccountStatus = "pending" | "approved" | "rejected" | "onboarded";
export type AccountRole = "user" | "admin";

export interface Account {
  id: string;
  entra_oid: string;
  email: string | null;
  full_name: string | null;
  company: string | null;
  account_type: string | null;
  role: AccountRole;
  status: AccountStatus;
  created_at: string;
  email_verified_at: string | null;
  approved_at: string | null;
  approved_by: string | null;
}

/**
 * Upsert the account row from Entra claims on sign-in. New users land as
 * status='pending' (admin approves before onboarding unlocks). Existing rows
 * only refresh email/full_name — status/role are never downgraded here.
 */
export async function upsertAccountFromEntra(input: {
  entraOid: string;
  email?: string | null;
  fullName?: string | null;
}): Promise<Account> {
  const { rows } = await query<Account>(
    `insert into accounts (entra_oid, email, full_name)
     values ($1, $2, $3)
     on conflict (entra_oid) do update
       set email     = coalesce(excluded.email, accounts.email),
           full_name = coalesce(excluded.full_name, accounts.full_name)
     returning *`,
    [input.entraOid, input.email ?? null, input.fullName ?? null]
  );
  return rows[0];
}

export async function getAccountByEntraOid(entraOid: string): Promise<Account | null> {
  const { rows } = await query<Account>(
    `select * from accounts where entra_oid = $1`,
    [entraOid]
  );
  return rows[0] ?? null;
}

export async function getAccount(id: string): Promise<Account | null> {
  const { rows } = await query<Account>(`select * from accounts where id = $1`, [id]);
  return rows[0] ?? null;
}

export async function listAccountsByStatus(status: AccountStatus): Promise<Account[]> {
  const { rows } = await query<Account>(
    `select * from accounts where status = $1 order by created_at asc`,
    [status]
  );
  return rows;
}

export async function setAccountStatus(
  id: string,
  status: AccountStatus,
  approvedBy?: string | null
): Promise<void> {
  await query(
    `update accounts set
       status = $2,
       approved_at = case when $2 in ('approved','rejected') then now() else approved_at end,
       approved_by = coalesce($3, approved_by)
     where id = $1`,
    [id, status, approvedBy ?? null]
  );
}
