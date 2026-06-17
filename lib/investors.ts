import "server-only";
import { query } from "@/lib/db";
import type { Investor, InvestorKind, InvestorStage } from "@/lib/investors-shared";

export type { Investor, InvestorKind, InvestorStage } from "@/lib/investors-shared";
export { INVESTOR_KINDS, INVESTOR_STAGES } from "@/lib/investors-shared";

export async function listInvestors(opts?: { search?: string; stage?: InvestorStage }): Promise<Investor[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts?.search) {
    params.push(`%${opts.search}%`);
    where.push(`(name ilike $${params.length} or firm ilike $${params.length})`);
  }
  if (opts?.stage) {
    params.push(opts.stage);
    where.push(`stage = $${params.length}`);
  }
  const { rows } = await query<Investor>(
    `select * from investors ${where.length ? "where " + where.join(" and ") : ""} order by updated_at desc`,
    params
  );
  return rows;
}

export async function getInvestor(id: string): Promise<Investor | null> {
  const { rows } = await query<Investor>(`select * from investors where id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createInvestor(input: {
  name: string;
  firm?: string | null;
  kind?: InvestorKind;
  stage?: InvestorStage | null;
  commitmentAmount?: number | null;
  allocationAmount?: number | null;
  notes?: string | null;
  ownerAccountId?: string | null;
}): Promise<Investor> {
  const { rows } = await query<Investor>(
    `insert into investors (name, firm, kind, stage, commitment_amount, allocation_amount, notes, owner_account_id)
     values ($1, $2, coalesce($3, 'vc'), $4, $5, $6, $7, $8)
     returning *`,
    [
      input.name,
      input.firm ?? null,
      input.kind ?? null,
      input.stage ?? null,
      input.commitmentAmount ?? null,
      input.allocationAmount ?? null,
      input.notes ?? null,
      input.ownerAccountId ?? null,
    ]
  );
  return rows[0];
}

export async function updateInvestor(
  id: string,
  patch: { name?: string; firm?: string | null; kind?: InvestorKind; stage?: InvestorStage; commitmentAmount?: number | null; allocationAmount?: number | null; notes?: string | null }
): Promise<Investor | null> {
  const { rows } = await query<Investor>(
    `update investors set
       name              = coalesce($2, name),
       firm              = coalesce($3, firm),
       kind              = coalesce($4, kind),
       stage             = coalesce($5, stage),
       commitment_amount = coalesce($6, commitment_amount),
       allocation_amount = coalesce($7, allocation_amount),
       notes             = coalesce($8, notes),
       updated_at = now()
     where id = $1 returning *`,
    [id, patch.name ?? null, patch.firm ?? null, patch.kind ?? null, patch.stage ?? null, patch.commitmentAmount ?? null, patch.allocationAmount ?? null, patch.notes ?? null]
  );
  return rows[0] ?? null;
}

// Set just the stage (kanban drag). null = move back to Unstaged.
export async function setInvestorStage(id: string, stage: InvestorStage | null): Promise<void> {
  await query(`update investors set stage = $2, updated_at = now() where id = $1`, [id, stage]);
}

export interface InvestorPipelineSummary {
  stageCounts: Record<string, number>;
  committedTotal: number; // committed + wired commitment_amount
  wiredTotal: number;
}

export async function investorPipelineSummary(): Promise<InvestorPipelineSummary> {
  const counts = await query<{ stage: string; n: number }>(
    `select stage, count(*)::int as n from investors group by stage`
  );
  const totals = await query<{ committed: string | null; wired: string | null }>(
    `select
       coalesce(sum(commitment_amount) filter (where stage in ('committed','wired')), 0) as committed,
       coalesce(sum(commitment_amount) filter (where stage = 'wired'), 0) as wired
     from investors`
  );
  return {
    stageCounts: Object.fromEntries(counts.rows.map((r) => [r.stage, r.n])),
    committedTotal: Number(totals.rows[0]?.committed ?? 0),
    wiredTotal: Number(totals.rows[0]?.wired ?? 0),
  };
}
