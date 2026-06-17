// Client-safe investor types + constants (no server-only / pg).
// Imported by both the server data module (lib/investors.ts) and client components.

export type InvestorKind = "angel" | "vc" | "strategic" | "lp" | "family_office";
export type InvestorStage = "prospect" | "pitched" | "diligence" | "committed" | "wired" | "passed";

export const INVESTOR_KINDS: InvestorKind[] = ["angel", "vc", "strategic", "lp", "family_office"];
export const INVESTOR_STAGES: InvestorStage[] = [
  "prospect",
  "pitched",
  "diligence",
  "committed",
  "wired",
  "passed",
];

export interface Investor {
  id: string;
  name: string;
  firm: string | null;
  kind: InvestorKind;
  stage: InvestorStage | null; // null = unstaged
  commitment_amount: string | null; // numeric comes back as string from pg
  allocation_amount: string | null;
  lead_person_id: string | null;
  owner_account_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}
