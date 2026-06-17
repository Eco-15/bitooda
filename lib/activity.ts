import "server-only";
import { query } from "@/lib/db";
import type { RelatedType } from "@/lib/tasks";

export type ActivityKind = "note" | "call" | "email" | "meeting";

export interface Activity {
  id: string;
  kind: ActivityKind;
  body: string;
  related_type: RelatedType;
  related_id: string;
  actor_account_id: string | null;
  created_at: string;
}

// Activity joined with the actor's name (for feeds).
export interface ActivityRow extends Activity {
  actor_name: string | null;
}

export async function listActivity(relatedType: RelatedType, relatedId: string): Promise<ActivityRow[]> {
  const { rows } = await query<ActivityRow>(
    `select a.*, acc.full_name as actor_name
       from activities a left join accounts acc on acc.id = a.actor_account_id
       where a.related_type = $1 and a.related_id = $2
       order by a.created_at desc`,
    [relatedType, relatedId]
  );
  return rows;
}

export async function recentActivity(limit = 12): Promise<ActivityRow[]> {
  const { rows } = await query<ActivityRow>(
    `select a.*, acc.full_name as actor_name
       from activities a left join accounts acc on acc.id = a.actor_account_id
       order by a.created_at desc limit $1`,
    [limit]
  );
  return rows;
}

export async function logActivity(input: {
  kind?: ActivityKind;
  body: string;
  relatedType: RelatedType;
  relatedId: string;
  actorAccountId?: string | null;
}): Promise<Activity> {
  const { rows } = await query<Activity>(
    `insert into activities (kind, body, related_type, related_id, actor_account_id)
     values (coalesce($1, 'note'), $2, $3, $4, $5) returning *`,
    [input.kind ?? null, input.body, input.relatedType, input.relatedId, input.actorAccountId ?? null]
  );
  return rows[0];
}
