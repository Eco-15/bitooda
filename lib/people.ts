import "server-only";
import { query } from "@/lib/db";

export interface Person {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  title: string | null;
  company_id: string | null;
  investor_id: string | null;
  tags: string[];
  source: string | null;
  notes: string | null;
  created_at: string;
}

// Person joined with its company name (for list views).
export interface PersonRow extends Person {
  company_name: string | null;
}

export async function listPeople(opts?: { search?: string; companyId?: string }): Promise<PersonRow[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts?.search) {
    params.push(`%${opts.search}%`);
    where.push(
      `(p.full_name ilike $${params.length} or p.email ilike $${params.length} or p.title ilike $${params.length} or array_to_string(p.tags, ' ') ilike $${params.length})`
    );
  }
  if (opts?.companyId) {
    params.push(opts.companyId);
    where.push(`p.company_id = $${params.length}`);
  }
  const { rows } = await query<PersonRow>(
    `select p.*, c.name as company_name
       from people p left join companies c on c.id = p.company_id
       ${where.length ? "where " + where.join(" and ") : ""}
       order by p.created_at desc`,
    params
  );
  return rows;
}

export async function getPerson(id: string): Promise<PersonRow | null> {
  const { rows } = await query<PersonRow>(
    `select p.*, c.name as company_name
       from people p left join companies c on c.id = p.company_id
       where p.id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function createPerson(input: {
  fullName: string;
  email?: string | null;
  phone?: string | null;
  title?: string | null;
  companyId?: string | null;
  investorId?: string | null;
  tags?: string[];
  source?: string | null;
  notes?: string | null;
}): Promise<Person> {
  const { rows } = await query<Person>(
    `insert into people (full_name, email, phone, title, company_id, investor_id, tags, source, notes)
     values ($1, $2, $3, $4, $5, $6, coalesce($7, '{}'), $8, $9)
     returning *`,
    [
      input.fullName,
      input.email ?? null,
      input.phone ?? null,
      input.title ?? null,
      input.companyId ?? null,
      input.investorId ?? null,
      input.tags ?? null,
      input.source ?? null,
      input.notes ?? null,
    ]
  );
  return rows[0];
}

export async function listPeopleByInvestor(investorId: string): Promise<Person[]> {
  const { rows } = await query<Person>(
    `select * from people where investor_id = $1 order by created_at asc`,
    [investorId]
  );
  return rows;
}

export async function updatePerson(
  id: string,
  patch: { fullName?: string; email?: string | null; phone?: string | null; title?: string | null; companyId?: string | null; notes?: string | null }
): Promise<Person | null> {
  const { rows } = await query<Person>(
    `update people set
       full_name  = coalesce($2, full_name),
       email      = coalesce($3, email),
       phone      = coalesce($4, phone),
       title      = coalesce($5, title),
       company_id = coalesce($6, company_id),
       notes      = coalesce($7, notes)
     where id = $1 returning *`,
    [id, patch.fullName ?? null, patch.email ?? null, patch.phone ?? null, patch.title ?? null, patch.companyId ?? null, patch.notes ?? null]
  );
  return rows[0] ?? null;
}

export async function peopleCount(): Promise<number> {
  const { rows } = await query<{ n: number }>(`select count(*)::int as n from people`);
  return rows[0]?.n ?? 0;
}
