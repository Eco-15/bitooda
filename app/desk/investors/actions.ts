"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import {
  createInvestor,
  updateInvestor,
  setInvestorStage,
  type InvestorKind,
  type InvestorStage,
} from "@/lib/investors";

async function requireAdmin() {
  const session = await auth();
  return session?.user?.role === "admin" ? session : null;
}
function s(fd: FormData, k: string): string {
  const v = fd.get(k);
  return typeof v === "string" ? v.trim() : "";
}
function n(fd: FormData, k: string): number | null {
  const raw = s(fd, k);
  if (!raw) return null;
  const parsed = Number(raw.replace(/[, $]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

export async function createInvestorAction(formData: FormData): Promise<void> {
  const session = await requireAdmin();
  if (!session) return;
  const name = s(formData, "name");
  if (!name) return;
  await createInvestor({
    name,
    firm: s(formData, "firm") || null,
    kind: (s(formData, "kind") || undefined) as InvestorKind | undefined,
    stage: (s(formData, "stage") || undefined) as InvestorStage | undefined,
    commitmentAmount: n(formData, "commitmentAmount"),
    ownerAccountId: session.user.accountId ?? null,
  });
  revalidatePath("/desk/investors");
}

export async function updateInvestorAction(formData: FormData): Promise<void> {
  if (!(await requireAdmin())) return;
  const id = s(formData, "id");
  if (!id) return;
  await updateInvestor(id, {
    name: s(formData, "name") || undefined,
    firm: s(formData, "firm"),
    kind: (s(formData, "kind") || undefined) as InvestorKind | undefined,
    stage: (s(formData, "stage") || undefined) as InvestorStage | undefined,
    commitmentAmount: n(formData, "commitmentAmount"),
    allocationAmount: n(formData, "allocationAmount"),
    notes: s(formData, "notes"),
  });
  revalidatePath(`/desk/investors/${id}`);
  revalidatePath("/desk/investors");
}

// Direct-call server action used by the kanban drag handler. null = Unstaged.
export async function setInvestorStageAction(id: string, stage: InvestorStage | null): Promise<void> {
  if (!(await requireAdmin())) return;
  await setInvestorStage(id, stage);
  revalidatePath("/desk/investors");
}
