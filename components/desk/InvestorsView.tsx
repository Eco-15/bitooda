"use client";

import { useState } from "react";
import { DataTable, type Column } from "@/components/desk/ui/DataTable";
import { Pill } from "@/components/desk/ui/Pill";
import { InvestorKanban } from "@/components/desk/InvestorKanban";
import { investorStageTone, label } from "@/components/desk/ui/tones";
import { money } from "@/lib/format";
import type { Investor } from "@/lib/investors-shared";

export function InvestorsView({ rows }: { rows: Investor[] }) {
  const [view, setView] = useState<"kanban" | "grid">("kanban");

  const columns: Column<Investor>[] = [
    {
      key: "name",
      header: "Investor",
      sortValue: (r) => r.name.toLowerCase(),
      render: (r) => <span className="font-medium text-ink">{r.name}</span>,
    },
    {
      key: "firm",
      header: "Firm",
      render: (r) => (r.firm ? <span className="text-muted">{r.firm}</span> : <span className="text-faint">—</span>),
    },
    {
      key: "kind",
      header: "Kind",
      sortValue: (r) => r.kind,
      render: (r) => <span className="capitalize text-muted">{label(r.kind)}</span>,
    },
    {
      key: "stage",
      header: "Stage",
      sortValue: (r) => r.stage ?? "",
      render: (r) =>
        r.stage ? (
          <Pill tone={investorStageTone(r.stage)}>{label(r.stage)}</Pill>
        ) : (
          <span className="text-faint">—</span>
        ),
    },
    {
      key: "commit",
      header: "Commitment",
      align: "right",
      sortValue: (r) => Number(r.commitment_amount ?? 0),
      render: (r) => (
        <span className="mono text-sm text-ink">
          {r.commitment_amount ? money(Number(r.commitment_amount)) : "—"}
        </span>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-3 flex gap-1">
        {(["kanban", "grid"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`px-3 py-1 text-xs capitalize ${
              view === v ? "bg-ink text-paper" : "border border-line text-muted hover:text-ink"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      {view === "kanban" ? (
        <InvestorKanban rows={rows} />
      ) : (
        <DataTable columns={columns} rows={rows} hrefBase="/desk/investors" empty="No investors yet — add one above." />
      )}
    </div>
  );
}
