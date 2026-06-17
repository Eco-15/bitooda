import type { ReactNode } from "react";
import { Topbar } from "@/components/desk/Topbar";

// Per-page header + padded content area inside the desk shell.
export function PageShell({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <Topbar title={title} action={action} />
      <main className="px-6 py-6">{children}</main>
    </>
  );
}
