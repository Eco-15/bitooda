import type { ReactNode } from "react";

// Bordered panel with an optional title bar. Shared (server or client).
export function DataCard({
  title,
  action,
  children,
  className = "",
  bodyClassName = "p-4",
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={`border border-line bg-paper ${className}`}>
      {title ? (
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">{title}</h3>
          {action}
        </div>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function StatBox({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-line bg-paper px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">{label}</p>
      <p className="mono mt-1 text-2xl font-light text-ink">{value}</p>
      {sub ? <p className="mt-0.5 text-[11px] text-faint">{sub}</p> : null}
    </div>
  );
}
