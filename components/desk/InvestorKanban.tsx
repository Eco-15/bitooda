"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { DragEvent } from "react";
import { INVESTOR_STAGES, type Investor, type InvestorStage } from "@/lib/investors-shared";
import { setInvestorStageAction } from "@/app/desk/investors/actions";
import { label } from "@/components/desk/ui/tones";
import { money } from "@/lib/format";

// "Unstaged" (null stage) first, then the pipeline stages.
const COLUMNS: { key: string; title: string; stage: InvestorStage | null }[] = [
  { key: "unstaged", title: "Unstaged", stage: null },
  ...INVESTOR_STAGES.map((s) => ({ key: s, title: label(s), stage: s as InvestorStage | null })),
];

export function InvestorKanban({ rows }: { rows: Investor[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  function onDrop(stage: InvestorStage | null, e: DragEvent) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;
    start(async () => {
      await setInvestorStageAction(id, stage);
      router.refresh();
    });
  }

  return (
    <div className={`flex gap-3 overflow-x-auto pb-2 ${pending ? "opacity-60" : ""}`}>
      {COLUMNS.map((col) => {
        const items = rows.filter((r) => r.stage === col.stage);
        return (
          <div
            key={col.key}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(col.stage, e)}
            className="min-w-[190px] flex-1 border border-line bg-paper"
          >
            <div className="flex items-center justify-between border-b border-line px-3 py-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-faint">{col.title}</span>
              <span className="mono text-xs text-faint">{items.length}</span>
            </div>
            <div className="min-h-[64px] space-y-2 p-2">
              {items.map((inv) => (
                <a
                  key={inv.id}
                  href={`/desk/investors/${inv.id}`}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("text/plain", inv.id)}
                  className="block cursor-grab border border-line bg-panel/40 px-2.5 py-2 hover:border-line-strong active:cursor-grabbing"
                >
                  <p className="text-sm font-medium text-ink">{inv.name}</p>
                  {inv.firm && inv.firm !== inv.name ? <p className="text-[11px] text-faint">{inv.firm}</p> : null}
                  {inv.commitment_amount ? (
                    <p className="mono mt-1 text-[11px] text-muted">{money(Number(inv.commitment_amount))}</p>
                  ) : null}
                </a>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
