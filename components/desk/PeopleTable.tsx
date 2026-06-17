"use client";

import { DataTable, type Column } from "@/components/desk/ui/DataTable";
import { formatDate } from "@/lib/format";
import type { PersonRow } from "@/lib/people";

export function PeopleTable({ rows }: { rows: PersonRow[] }) {
  const columns: Column<PersonRow>[] = [
    {
      key: "name",
      header: "Name",
      sortValue: (r) => r.full_name.toLowerCase(),
      render: (r) => <span className="font-medium text-ink">{r.full_name}</span>,
    },
    {
      key: "title",
      header: "Title",
      render: (r) => (r.title ? <span className="text-muted">{r.title}</span> : <span className="text-faint">—</span>),
    },
    {
      key: "company",
      header: "Company",
      sortValue: (r) => (r.company_name ?? "").toLowerCase(),
      render: (r) =>
        r.company_name ? <span className="text-muted">{r.company_name}</span> : <span className="text-faint">—</span>,
    },
    {
      key: "email",
      header: "Email",
      render: (r) => (r.email ? <span className="text-muted">{r.email}</span> : <span className="text-faint">—</span>),
    },
    {
      key: "created",
      header: "Added",
      align: "right",
      sortValue: (r) => r.created_at,
      render: (r) => <span className="mono text-xs text-faint">{formatDate(r.created_at)}</span>,
    },
  ];
  return <DataTable columns={columns} rows={rows} hrefBase="/desk/people" empty="No people yet — add one above." />;
}
