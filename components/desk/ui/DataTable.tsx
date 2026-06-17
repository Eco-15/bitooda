"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export type Column<T> = {
  key: string;
  header: string;
  align?: "left" | "right";
  sortValue?: (row: T) => string | number;
  render: (row: T) => ReactNode;
};

// Generic sortable table. Define columns (with render fns) inside a client
// component and pass plain serializable rows from the server page.
export function DataTable<T extends { id: string }>({
  columns,
  rows,
  hrefBase,
  empty = "Nothing here yet.",
}: {
  columns: Column<T>[];
  rows: T[];
  hrefBase?: string;
  empty?: string;
}) {
  const router = useRouter();
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [dir, setDir] = useState<"asc" | "desc">("asc");

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return rows;
    const sv = col.sortValue;
    return [...rows].sort((a, b) => {
      const av = sv(a);
      const bv = sv(b);
      if (av < bv) return dir === "asc" ? -1 : 1;
      if (av > bv) return dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [rows, sortKey, dir, columns]);

  function toggleSort(k: string) {
    if (sortKey === k) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setDir("asc");
    }
  }

  if (rows.length === 0) {
    return (
      <div className="border border-line bg-paper px-4 py-12 text-center text-sm text-faint">{empty}</div>
    );
  }

  return (
    <div className="overflow-x-auto border border-line bg-paper">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line bg-panel/40">
            {columns.map((c) => (
              <th
                key={c.key}
                onClick={c.sortValue ? () => toggleSort(c.key) : undefined}
                className={`px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-faint ${
                  c.align === "right" ? "text-right" : "text-left"
                } ${c.sortValue ? "cursor-pointer select-none hover:text-ink" : ""}`}
              >
                {c.header}
                {sortKey === c.key ? (dir === "asc" ? " ↑" : " ↓") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr
              key={row.id}
              onClick={hrefBase ? () => router.push(`${hrefBase}/${row.id}`) : undefined}
              className={`border-b border-line last:border-0 ${
                hrefBase ? "cursor-pointer hover:bg-panel" : ""
              }`}
            >
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={`px-3 py-2.5 align-middle ${c.align === "right" ? "text-right" : "text-left"}`}
                >
                  {c.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
