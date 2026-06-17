"use client";

import { DataTable, type Column } from "@/components/desk/ui/DataTable";
import { Pill } from "@/components/desk/ui/Pill";
import { companyKindTone, companyStageTone, label } from "@/components/desk/ui/tones";
import { formatDate } from "@/lib/format";
import type { Company } from "@/lib/companies";

export function ClientsTable({ rows }: { rows: Company[] }) {
  const columns: Column<Company>[] = [
    {
      key: "name",
      header: "Company",
      sortValue: (r) => r.name.toLowerCase(),
      render: (r) => <span className="font-medium text-ink">{r.name}</span>,
    },
    {
      key: "kind",
      header: "Kind",
      sortValue: (r) => r.kind,
      render: (r) => <Pill tone={companyKindTone(r.kind)}>{label(r.kind)}</Pill>,
    },
    {
      key: "stage",
      header: "Stage",
      sortValue: (r) => r.stage,
      render: (r) => <Pill tone={companyStageTone(r.stage)}>{r.stage}</Pill>,
    },
    {
      key: "domain",
      header: "Domain",
      render: (r) =>
        r.domain ? <span className="text-muted">{r.domain}</span> : <span className="text-faint">—</span>,
    },
    {
      key: "updated",
      header: "Updated",
      align: "right",
      sortValue: (r) => r.updated_at,
      render: (r) => <span className="mono text-xs text-faint">{formatDate(r.updated_at)}</span>,
    },
  ];
  return (
    <DataTable columns={columns} rows={rows} hrefBase="/desk/clients" empty="No companies yet — add one above." />
  );
}
