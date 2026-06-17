import type { ReactNode } from "react";

export type Tone = "neutral" | "ink" | "green" | "amber" | "red" | "blue";

const TONES: Record<Tone, string> = {
  neutral: "bg-panel text-muted border-line",
  ink: "bg-ink text-paper border-ink",
  green: "border-[#bfe0cd] bg-[#e7f3ec] text-[#0f7a4d]",
  amber: "border-[#ecd9b0] bg-[#fbf2e2] text-[#8a6100]",
  red: "border-[#eccbc6] bg-[#fbeae8] text-[#c0392b]",
  blue: "border-[#c6d4ea] bg-[#e8eef7] text-[#2b5797]",
};

export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`inline-flex items-center border px-2 py-0.5 text-[11px] font-medium capitalize ${TONES[tone]}`}>
      {children}
    </span>
  );
}
