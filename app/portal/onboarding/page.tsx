import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Section, Eyebrow } from "@/components/Section";
import { getAccount } from "@/lib/accounts";
import { listKycDocuments, KYC_DOC_TYPES, KYC_DOC_LABELS } from "@/lib/kyc";
import { REQUIRED_AGREEMENTS } from "@/lib/agreements";
import { formatDateTime } from "@/lib/format";
import { uploadKycAction, acceptAgreementsAction } from "./actions";

export const dynamic = "force-dynamic";

const fieldCls = "border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

export default async function OnboardingWizard() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  const accountId = session.user.accountId;
  const account = accountId ? await getAccount(accountId) : null;
  if (!account || !accountId) redirect("/login");
  if (account.role === "admin") redirect("/desk");
  if (account.status !== "approved") redirect("/portal");

  const docs = await listKycDocuments(accountId);

  return (
    <Section className="min-h-[70vh]">
      <Eyebrow>Onboarding</Eyebrow>
      <h1 className="display mt-4 text-4xl">Complete your onboarding</h1>
      <p className="mt-4 max-w-xl text-muted">
        Upload your KYC/AML documents, then review and accept the agreements to activate your account.
      </p>

      <div className="mt-10 max-w-xl space-y-6">
        <div className="border border-line bg-paper p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-faint">1 · KYC documents</h2>
          <form action={uploadKycAction} className="mt-4 flex flex-wrap items-end gap-2">
            <select name="docType" className={fieldCls}>
              {KYC_DOC_TYPES.map((t) => (
                <option key={t} value={t}>{KYC_DOC_LABELS[t]}</option>
              ))}
            </select>
            <input type="file" name="file" required accept="application/pdf,image/png,image/jpeg" className="text-sm" />
            <button className="bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-muted">Upload</button>
          </form>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {docs.length === 0 ? (
              <li className="py-3 text-xs text-faint">No documents uploaded yet.</li>
            ) : (
              docs.map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <span className="text-ink">
                    {KYC_DOC_LABELS[d.doc_type]} — <span className="text-muted">{d.original_filename}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-faint">{formatDateTime(d.uploaded_at)}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="border border-line bg-paper p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-faint">2 · Agreements</h2>
          {docs.length === 0 ? (
            <p className="mt-4 text-sm text-faint">Upload at least one document above to continue.</p>
          ) : (
            <form action={acceptAgreementsAction} className="mt-4 space-y-3">
              {REQUIRED_AGREEMENTS.map((a) => (
                <label key={a.key} className="flex items-start gap-2 text-sm text-ink">
                  <input type="checkbox" name={`agree_${a.key}`} required className="mt-1" />
                  <span>
                    I have read and accept the{" "}
                    <Link href={a.href} target="_blank" className="underline hover:text-muted">
                      {a.title}
                    </Link>{" "}
                    (v{a.version}).
                  </span>
                </label>
              ))}
              <button className="mt-2 bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-muted">
                Accept &amp; complete onboarding
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
