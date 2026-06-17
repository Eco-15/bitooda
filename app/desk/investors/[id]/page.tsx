import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard } from "@/components/desk/ui/DataCard";
import { Pill } from "@/components/desk/ui/Pill";
import { Labeled, inputCls, SubmitButton } from "@/components/desk/ui/form";
import { investorStageTone, label } from "@/components/desk/ui/tones";
import { RelatedTasks } from "@/components/desk/RelatedTasks";
import { RelatedActivity } from "@/components/desk/RelatedActivity";
import { getInvestor, INVESTOR_KINDS, INVESTOR_STAGES } from "@/lib/investors";
import { listPeopleByInvestor } from "@/lib/people";
import { listTasks } from "@/lib/tasks";
import { listActivity } from "@/lib/activity";
import { updateInvestorAction } from "../actions";

export default async function InvestorDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const investor = await getInvestor(id);
  if (!investor) notFound();

  const [contacts, tasks, activity] = await Promise.all([
    listPeopleByInvestor(id),
    listTasks({ relatedType: "investor", relatedId: id }),
    listActivity("investor", id),
  ]);
  const path = `/desk/investors/${id}`;

  return (
    <PageShell
      title={investor.name}
      action={
        <Link href="/desk/investors" className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint hover:text-ink">
          ← Investors
        </Link>
      }
    >
      <div className="mb-4">
        {investor.stage ? (
          <Pill tone={investorStageTone(investor.stage)}>{label(investor.stage)}</Pill>
        ) : (
          <Pill tone="neutral">Unstaged</Pill>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <DataCard title="Details">
          <form action={updateInvestorAction} className="space-y-3">
            <input type="hidden" name="id" value={investor.id} />
            <div className="grid grid-cols-2 gap-3">
              <Labeled label="Name">
                <input name="name" defaultValue={investor.name} className={inputCls} />
              </Labeled>
              <Labeled label="Firm">
                <input name="firm" defaultValue={investor.firm ?? ""} className={inputCls} />
              </Labeled>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Labeled label="Kind">
                <select name="kind" defaultValue={investor.kind} className={`${inputCls} capitalize`}>
                  {INVESTOR_KINDS.map((k) => (
                    <option key={k} value={k}>{label(k)}</option>
                  ))}
                </select>
              </Labeled>
              <Labeled label="Stage">
                <select name="stage" defaultValue={investor.stage ?? ""} className={`${inputCls} capitalize`}>
                  <option value="">— Unstaged —</option>
                  {INVESTOR_STAGES.map((st) => (
                    <option key={st} value={st}>{label(st)}</option>
                  ))}
                </select>
              </Labeled>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Labeled label="Commitment $">
                <input name="commitmentAmount" defaultValue={investor.commitment_amount ?? ""} className={inputCls} />
              </Labeled>
              <Labeled label="Allocation $">
                <input name="allocationAmount" defaultValue={investor.allocation_amount ?? ""} className={inputCls} />
              </Labeled>
            </div>
            <Labeled label="Notes">
              <textarea name="notes" defaultValue={investor.notes ?? ""} rows={4} className={inputCls} />
            </Labeled>
            <SubmitButton>Save</SubmitButton>
          </form>
        </DataCard>

        <div className="space-y-4">
          <DataCard title={`Contacts (${contacts.length})`} bodyClassName="p-0">
            <ul className="divide-y divide-line">
              {contacts.length === 0 ? (
                <li className="px-4 py-6 text-center text-xs text-faint">No contacts linked.</li>
              ) : (
                contacts.map((p) => (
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
          <RelatedTasks relatedType="investor" relatedId={id} path={path} items={tasks} />
          <RelatedActivity relatedType="investor" relatedId={id} path={path} items={activity} />
        </div>
      </div>
    </PageShell>
  );
}
