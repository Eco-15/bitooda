import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard } from "@/components/desk/ui/DataCard";
import { Pill } from "@/components/desk/ui/Pill";
import { Labeled, inputCls, SubmitButton } from "@/components/desk/ui/form";
import { companyKindTone, companyStageTone, label } from "@/components/desk/ui/tones";
import { RelatedTasks } from "@/components/desk/RelatedTasks";
import { RelatedActivity } from "@/components/desk/RelatedActivity";
import { getCompany, COMPANY_KINDS, COMPANY_STAGES } from "@/lib/companies";
import { listPeople } from "@/lib/people";
import { listTasks } from "@/lib/tasks";
import { listActivity } from "@/lib/activity";
import { updateCompanyAction } from "../actions";

export default async function CompanyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const company = await getCompany(id);
  if (!company) notFound();

  const [people, tasks, activity] = await Promise.all([
    listPeople({ companyId: id }),
    listTasks({ relatedType: "company", relatedId: id }),
    listActivity("company", id),
  ]);
  const path = `/desk/clients/${id}`;

  return (
    <PageShell
      title={company.name}
      action={
        <Link href="/desk/clients" className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint hover:text-ink">
          ← Clients
        </Link>
      }
    >
      <div className="mb-4 flex items-center gap-2">
        <Pill tone={companyKindTone(company.kind)}>{label(company.kind)}</Pill>
        <Pill tone={companyStageTone(company.stage)}>{company.stage}</Pill>
        {company.account_id ? <Pill tone="green">KYC linked</Pill> : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4">
          <DataCard title="Details">
            <form action={updateCompanyAction} className="space-y-3">
              <input type="hidden" name="id" value={company.id} />
              <Labeled label="Name">
                <input name="name" defaultValue={company.name} className={inputCls} />
              </Labeled>
              <Labeled label="Domain">
                <input name="domain" defaultValue={company.domain ?? ""} className={inputCls} />
              </Labeled>
              <div className="grid grid-cols-2 gap-3">
                <Labeled label="Kind">
                  <select name="kind" defaultValue={company.kind} className={`${inputCls} capitalize`}>
                    {COMPANY_KINDS.map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </Labeled>
                <Labeled label="Stage">
                  <select name="stage" defaultValue={company.stage} className={`${inputCls} capitalize`}>
                    {COMPANY_STAGES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </Labeled>
              </div>
              <Labeled label="Notes">
                <textarea name="notes" defaultValue={company.notes ?? ""} rows={4} className={inputCls} />
              </Labeled>
              <SubmitButton>Save</SubmitButton>
            </form>
          </DataCard>

          <DataCard title={`People (${people.length})`} bodyClassName="p-0">
            <ul className="divide-y divide-line">
              {people.length === 0 ? (
                <li className="px-4 py-6 text-center text-xs text-faint">No contacts linked.</li>
              ) : (
                people.map((p) => (
                  <li key={p.id}>
                    <Link href={`/desk/people/${p.id}`} className="flex items-center justify-between px-4 py-2.5 hover:bg-panel">
                      <span className="text-sm text-ink">{p.full_name}</span>
                      <span className="text-xs text-faint">{p.title ?? p.email ?? ""}</span>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </DataCard>
        </div>

        <div className="space-y-4">
          <RelatedTasks relatedType="company" relatedId={id} path={path} items={tasks} />
          <RelatedActivity relatedType="company" relatedId={id} path={path} items={activity} />
        </div>
      </div>
    </PageShell>
  );
}
