import type { ReactNode } from "react";

export function Topbar({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-line bg-paper/90 px-6 backdrop-blur">
      <h1 className="font-display text-xl tracking-tight text-ink">{title}</h1>
      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </header>
  );
}
