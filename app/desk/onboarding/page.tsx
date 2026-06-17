import Link from "next/link";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard } from "@/components/desk/ui/DataCard";
import { Pill } from "@/components/desk/ui/Pill";
import { listAccountsByStatus } from "@/lib/accounts";
import { formatDateTime } from "@/lib/format";

export default async function OnboardingQueue() {
  const pending = await listAccountsByStatus("pending");

  return (
    <PageShell title="Onboarding queue">
      <DataCard title={`Pending review (${pending.length})`} bodyClassName="p-0">
        <ul className="divide-y divide-line">
          {pending.length === 0 ? (
            <li className="px-4 py-10 text-center text-sm text-faint">No accounts awaiting review.</li>
          ) : (
            pending.map((a) => (
              <li key={a.id}>
                <Link href={`/desk/onboarding/${a.id}`} className="flex items-center justify-between px-4 py-3 hover:bg-panel">
                  <div>
                    <p className="text-sm font-medium text-ink">{a.full_name ?? a.email ?? "Unnamed account"}</p>
                    <p className="text-[11px] text-faint">{a.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Pill tone="amber">{a.status}</Pill>
                    <span className="mono text-[11px] text-faint">{formatDateTime(a.created_at)}</span>
                  </div>
                </Link>
              </li>
            ))
          )}
        </ul>
      </DataCard>
    </PageShell>
  );
}
