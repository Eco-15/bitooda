import "server-only";
import { query } from "@/lib/db";

export type CompanyKind = "client" | "prospect" | "counterparty" | "partner" | "other";
export type CompanyStage = "lead" | "contacted" | "onboarding" | "active" | "dormant";

export const COMPANY_KINDS: CompanyKind[] = ["client", "prospect", "counterparty", "partner", "other"];
export const COMPANY_STAGES: CompanyStage[] = ["lead", "contacted", "onboarding", "active", "dormant"];

export interface Company {
  id: string;
  name: string;
  domain: string | null;
  kind: CompanyKind;
  stage: CompanyStage;
  account_id: string | null;
  owner_account_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export async function listCompanies(opts?: {
  search?: string;
  kind?: CompanyKind;
  stage?: CompanyStage;
}): Promise<Company[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts?.search) {
    params.push(`%${opts.search}%`);
    where.push(`(name ilike $${params.length} or domain ilike $${params.length})`);
  }
  if (opts?.kind) {
    params.push(opts.kind);
    where.push(`kind = $${params.length}`);
  }
  if (opts?.stage) {
    params.push(opts.stage);
    where.push(`stage = $${params.length}`);
  }
  const { rows } = await query<Company>(
    `select * from companies ${where.length ? "where " + where.join(" and ") : ""} order by updated_at desc`,
    params
  );
  return rows;
}

export async function getCompany(id: string): Promise<Company | null> {
  const { rows } = await query<Company>(`select * from companies where id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createCompany(input: {
  name: string;
  domain?: string | null;
  kind?: CompanyKind;
  stage?: CompanyStage;
  notes?: string | null;
  ownerAccountId?: string | null;
}): Promise<Company> {
  const { rows } = await query<Company>(
    `insert into companies (name, domain, kind, stage, notes, owner_account_id)
     values ($1, $2, coalesce($3, 'prospect'), coalesce($4, 'lead'), $5, $6)
     returning *`,
    [input.name, input.domain ?? null, input.kind ?? null, input.stage ?? null, input.notes ?? null, input.ownerAccountId ?? null]
  );
  return rows[0];
}

export async function updateCompany(
  id: string,
  patch: { name?: string; domain?: string | null; kind?: CompanyKind; stage?: CompanyStage; notes?: string | null }
): Promise<Company | null> {
  const { rows } = await query<Company>(
    `update companies set
       name   = coalesce($2, name),
       domain = coalesce($3, domain),
       kind   = coalesce($4, kind),
       stage  = coalesce($5, stage),
       notes  = coalesce($6, notes),
       updated_at = now()
     where id = $1 returning *`,
    [id, patch.name ?? null, patch.domain ?? null, patch.kind ?? null, patch.stage ?? null, patch.notes ?? null]
  );
  return rows[0] ?? null;
}

export async function companyStageCounts(): Promise<Record<string, number>> {
  const { rows } = await query<{ stage: string; n: number }>(
    `select stage, count(*)::int as n from companies group by stage`
  );
  return Object.fromEntries(rows.map((r) => [r.stage, r.n]));
}
