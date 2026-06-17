import "server-only";
import { query } from "@/lib/db";

// Append-only KYC/AML audit trail.
export async function logAudit(input: {
  accountId?: string | null;
  actor?: string | null;
  action: string;
  detail?: Record<string, unknown> | null;
}): Promise<void> {
  await query(
    `insert into audit_log (account_id, actor, action, detail)
     values ($1, $2, $3, $4)`,
    [input.accountId ?? null, input.actor ?? null, input.action, input.detail ? JSON.stringify(input.detail) : null]
  );
}
