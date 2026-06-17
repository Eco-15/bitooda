import Link from "next/link";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard, StatBox } from "@/components/desk/ui/DataCard";
import { Pill } from "@/components/desk/ui/Pill";
import { companyStageTone, investorStageTone, label } from "@/components/desk/ui/tones";
import { listCompanies, companyStageCounts, COMPANY_STAGES } from "@/lib/companies";
import { peopleCount } from "@/lib/people";
import { investorPipelineSummary, INVESTOR_STAGES } from "@/lib/investors";
import { openTaskCount, dueTaskCount } from "@/lib/tasks";
import { recentActivity } from "@/lib/activity";
import { money, formatDateTime } from "@/lib/format";

const RELATED_PATH: Record<string, string> = {
  company: "/desk/clients",
  person: "/desk/people",
  investor: "/desk/investors",
};

export default async function DeskHome() {
  const [companies, stageCounts, ppl, inv, openTasks, dueTasks, activity] = await Promise.all([
    listCompanies(),
    companyStageCounts(),
    peopleCount(),
    investorPipelineSummary(),
    openTaskCount(),
    dueTaskCount(),
    recentActivity(10),
  ]);

  return (
    <PageShell title="Home">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatBox label="Companies" value={String(companies.length)} sub={`${stageCounts.active ?? 0} active`} />
        <StatBox label="People" value={String(ppl)} />
        <StatBox label="Committed" value={money(inv.committedTotal)} sub={`${money(inv.wiredTotal)} wired`} />
        <StatBox label="Open tasks" value={String(openTasks)} sub={`${dueTasks} due`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <DataCard title="Client pipeline" bodyClassName="p-0">
          <ul className="divide-y divide-line">
            {COMPANY_STAGES.map((st) => (
              <li key={st} className="flex items-center justify-between px-4 py-2.5">
                <Pill tone={companyStageTone(st)}>{st}</Pill>
                <span className="mono text-sm text-ink">{stageCounts[st] ?? 0}</span>
              </li>
            ))}
          </ul>
        </DataCard>

        <DataCard title="Investor pipeline" bodyClassName="p-0">
          <ul className="divide-y divide-line">
            {INVESTOR_STAGES.map((st) => (
              <li key={st} className="flex items-center justify-between px-4 py-2.5">
                <Pill tone={investorStageTone(st)}>{label(st)}</Pill>
                <span className="mono text-sm text-ink">{inv.stageCounts[st] ?? 0}</span>
              </li>
            ))}
          </ul>
        </DataCard>
      </div>

      <div className="mt-4">
        <DataCard title="Recent activity" bodyClassName="p-0">
          <ul className="divide-y divide-line">
            {activity.length === 0 ? (
              <li className="px-4 py-8 text-center text-xs text-faint">No activity logged yet.</li>
            ) : (
              activity.map((a) => (
                <li key={a.id} className="px-4 py-3">
                  <div className="flex items-center justify-between text-[11px] text-faint">
                    <span className="uppercase tracking-[0.1em]">{a.kind}</span>
                    <span>{formatDateTime(a.created_at)}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink">
                    {a.body}{" "}
                    <Link href={`${RELATED_PATH[a.related_type]}/${a.related_id}`} className="text-faint underline hover:text-ink">
                      ↗
                    </Link>
                  </p>
                </li>
              ))
            )}
          </ul>
        </DataCard>
      </div>
    </PageShell>
  );
}
