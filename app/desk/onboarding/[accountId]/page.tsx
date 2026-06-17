import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard } from "@/components/desk/ui/DataCard";
import { Pill } from "@/components/desk/ui/Pill";
import { getAccount } from "@/lib/accounts";
import { listKycDocuments, KYC_DOC_LABELS } from "@/lib/kyc";
import { listAgreements } from "@/lib/agreements";
import { getSignedDownloadUrl } from "@/lib/blob";
import { formatDateTime } from "@/lib/format";
import { approveAccountAction, rejectAccountAction } from "../actions";

export const dynamic = "force-dynamic";

const statusTone = (s: string) =>
  s === "approved" || s === "onboarded" ? "green" : s === "rejected" ? "red" : "amber";

export default async function ReviewAccount({ params }: { params: Promise<{ accountId: string }> }) {
  const { accountId } = await params;
  const account = await getAccount(accountId);
  if (!account) notFound();

  const [docs, agreements] = await Promise.all([
    listKycDocuments(accountId),
    listAgreements(accountId),
  ]);
  const docLinks = await Promise.all(
    docs.map(async (d) => ({
      d,
      url: await getSignedDownloadUrl("kyc-documents", d.blob_path).catch(() => null),
    }))
  );

  return (
    <PageShell
      title={account.full_name ?? account.email ?? "Account"}
      action={
        <Link href="/desk/onboarding" className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint hover:text-ink">
          ← Queue
        </Link>
      }
    >
      <div className="mb-4 flex items-center gap-2">
        <Pill tone={statusTone(account.status)}>{account.status}</Pill>
        <span className="text-sm text-muted">{account.email}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4">
          <DataCard title={`KYC documents (${docs.length})`} bodyClassName="p-0">
            <ul className="divide-y divide-line">
              {docLinks.length === 0 ? (
                <li className="px-4 py-6 text-center text-xs text-faint">No documents uploaded.</li>
              ) : (
                docLinks.map(({ d, url }) => (
                  <li key={d.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                    <span className="text-ink">
                      {KYC_DOC_LABELS[d.doc_type]} — <span className="text-muted">{d.original_filename}</span>
                    </span>
                    {url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="text-[11px] underline text-faint hover:text-ink">
                        Open (SAS) ↗
                      </a>
                    ) : (
                      <span className="text-[11px] text-faint">unavailable</span>
                    )}
                  </li>
                ))
              )}
            </ul>
          </DataCard>

          <DataCard title={`Agreements (${agreements.length})`} bodyClassName="p-0">
            <ul className="divide-y divide-line">
              {agreements.length === 0 ? (
                <li className="px-4 py-6 text-center text-xs text-faint">No agreements signed.</li>
              ) : (
                agreements.map((a) => (
                  <li key={a.id} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <span className="text-ink">
                      {a.agreement_key} <span className="text-faint">v{a.version}</span>
                    </span>
                    <span className="text-[11px] text-faint">
                      {a.status} · {a.accepted_at ? formatDateTime(a.accepted_at) : "—"}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </DataCard>
        </div>

        <DataCard title="Decision">
          {account.status === "pending" ? (
            <div className="flex gap-2">
              <form action={approveAccountAction}>
                <input type="hidden" name="accountId" value={account.id} />
                <button className="bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-muted">Approve</button>
              </form>
              <form action={rejectAccountAction}>
                <input type="hidden" name="accountId" value={account.id} />
                <button className="border border-ink px-4 py-2 text-sm font-medium text-ink hover:bg-ink hover:text-paper">
                  Reject
                </button>
              </form>
            </div>
          ) : (
            <p className="text-sm text-muted">
              This account is <span className="capitalize">{account.status}</span>
              {account.approved_at ? ` (${formatDateTime(account.approved_at)})` : ""}.
            </p>
          )}
        </DataCard>
      </div>
    </PageShell>
  );
}
