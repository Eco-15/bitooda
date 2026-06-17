import { PageShell } from "@/components/desk/PageShell";
import { InvestorsView } from "@/components/desk/InvestorsView";
import { listInvestors, INVESTOR_KINDS, INVESTOR_STAGES } from "@/lib/investors";
import { label } from "@/components/desk/ui/tones";
import { createInvestorAction } from "./actions";

const fieldCls = "border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

export default async function InvestorsPage() {
  const investors = await listInvestors();
  return (
    <PageShell title="Investors">
      <form action={createInvestorAction} className="mb-4 flex flex-wrap items-end gap-2 border border-line bg-paper p-3">
        <input name="name" required placeholder="Investor name" className={`min-w-[170px] flex-1 ${fieldCls}`} />
        <input name="firm" placeholder="Firm" className={fieldCls} />
        <select name="kind" defaultValue="vc" className={`${fieldCls} capitalize`}>
          {INVESTOR_KINDS.map((k) => (
            <option key={k} value={k}>{label(k)}</option>
          ))}
        </select>
        <select name="stage" defaultValue="prospect" className={`${fieldCls} capitalize`}>
          {INVESTOR_STAGES.map((st) => (
            <option key={st} value={st}>{label(st)}</option>
          ))}
        </select>
        <input name="commitmentAmount" placeholder="Commit $" className={`w-28 ${fieldCls}`} />
        <button className="bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-muted">Add investor</button>
      </form>
      <InvestorsView rows={investors} />
    </PageShell>
  );
}
