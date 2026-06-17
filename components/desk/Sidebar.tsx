"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DESK_NAV } from "@/lib/desk-nav";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-[15rem] flex-col border-r border-line bg-paper">
      <div className="flex h-14 items-center gap-2 border-b border-line px-5">
        <span className="font-display text-lg tracking-tight text-ink">BitOoda</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Desk</span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {DESK_NAV.map((item) => {
          const active =
            item.href === "/desk" ? pathname === "/desk" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 text-sm transition-colors ${
                active ? "bg-ink text-paper" : "text-muted hover:bg-panel hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-line px-5 py-4">
        <Link
          href="/portal"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint hover:text-ink"
        >
          ← Exit to portal
        </Link>
      </div>
    </aside>
  );
}
