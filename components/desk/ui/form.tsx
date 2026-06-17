import type { ReactNode } from "react";

export const inputCls =
  "w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-ink";
export const labelCls = "block text-[11px] font-semibold uppercase tracking-[0.1em] text-faint";

// Label stacked above its field. Wrap an <input>/<select>/<textarea> using inputCls.
export function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className={labelCls}>{label}</span>
      {children}
    </label>
  );
}

export function SubmitButton({ children, pending }: { children: ReactNode; pending?: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-muted disabled:opacity-50"
    >
      {pending ? "Saving…" : children}
    </button>
  );
}
