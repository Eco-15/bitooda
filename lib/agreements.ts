import "server-only";
import { query } from "@/lib/db";

export interface Agreement {
  id: string;
  account_id: string;
  agreement_key: string;
  version: string;
  provider: string;
  status: string;
  accepted_at: string | null;
  ip: string | null;
  user_agent: string | null;
  envelope_id: string | null;
  document_path: string | null;
}

// The agreements a client must accept during onboarding (clickwrap MVP).
export const REQUIRED_AGREEMENTS: { key: string; version: string; title: string; href: string }[] = [
  { key: "terms-of-use", version: "2026-01", title: "Terms of Use", href: "/terms-of-use" },
  { key: "privacy-policy", version: "2026-01", title: "Privacy Policy", href: "/privacy-policy" },
  { key: "disclosures", version: "2026-01", title: "Disclosures", href: "/disclosures" },
];

export async function recordAgreement(input: {
  accountId: string;
  agreementKey: string;
  version: string;
  ip?: string | null;
  userAgent?: string | null;
}): Promise<void> {
  await query(
    `insert into agreements (account_id, agreement_key, version, provider, status, accepted_at, ip, user_agent)
     values ($1, $2, $3, 'clickwrap', 'signed', now(), $4, $5)`,
    [input.accountId, input.agreementKey, input.version, input.ip ?? null, input.userAgent ?? null]
  );
}

export async function listAgreements(accountId: string): Promise<Agreement[]> {
  const { rows } = await query<Agreement>(
    `select * from agreements where account_id = $1 order by accepted_at desc nulls last`,
    [accountId]
  );
  return rows;
}
