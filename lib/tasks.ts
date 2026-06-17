import "server-only";
import { query } from "@/lib/db";

export type TaskStatus = "open" | "done";
export type RelatedType = "company" | "person" | "investor";

export interface Task {
  id: string;
  title: string;
  due_date: string | null;
  status: TaskStatus;
  assignee_account_id: string | null;
  related_type: RelatedType | null;
  related_id: string | null;
  created_at: string;
}

export async function listTasks(opts?: {
  status?: TaskStatus;
  relatedType?: RelatedType;
  relatedId?: string;
}): Promise<Task[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts?.status) {
    params.push(opts.status);
    where.push(`status = $${params.length}`);
  }
  if (opts?.relatedType && opts?.relatedId) {
    params.push(opts.relatedType, opts.relatedId);
    where.push(`related_type = $${params.length - 1} and related_id = $${params.length}`);
  }
  const { rows } = await query<Task>(
    `select * from tasks ${where.length ? "where " + where.join(" and ") : ""}
       order by (status = 'done'), due_date asc nulls last, created_at desc`,
    params
  );
  return rows;
}

export async function createTask(input: {
  title: string;
  dueDate?: string | null;
  assigneeAccountId?: string | null;
  relatedType?: RelatedType | null;
  relatedId?: string | null;
}): Promise<Task> {
  const { rows } = await query<Task>(
    `insert into tasks (title, due_date, assignee_account_id, related_type, related_id)
     values ($1, $2, $3, $4, $5) returning *`,
    [input.title, input.dueDate || null, input.assigneeAccountId ?? null, input.relatedType ?? null, input.relatedId ?? null]
  );
  return rows[0];
}

export async function setTaskStatus(id: string, status: TaskStatus): Promise<void> {
  await query(`update tasks set status = $2 where id = $1`, [id, status]);
}

export async function openTaskCount(): Promise<number> {
  const { rows } = await query<{ n: number }>(`select count(*)::int as n from tasks where status = 'open'`);
  return rows[0]?.n ?? 0;
}

// Open tasks due today or earlier.
export async function dueTaskCount(): Promise<number> {
  const { rows } = await query<{ n: number }>(
    `select count(*)::int as n from tasks where status = 'open' and due_date is not null and due_date <= current_date`
  );
  return rows[0]?.n ?? 0;
}
