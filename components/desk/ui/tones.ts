import type { Tone } from "@/components/desk/ui/Pill";

const map = (m: Record<string, Tone>, k: string): Tone => m[k] ?? "neutral";

export const companyStageTone = (s: string) =>
  map({ lead: "neutral", contacted: "blue", onboarding: "amber", active: "green", dormant: "red" }, s);

export const companyKindTone = (k: string) =>
  map({ client: "green", prospect: "blue", counterparty: "neutral", partner: "ink", other: "neutral" }, k);

export const investorStageTone = (s: string) =>
  map({ prospect: "neutral", pitched: "blue", diligence: "amber", committed: "green", wired: "ink", passed: "red" }, s);

export const label = (s: string) => s.replace(/_/g, " ");
