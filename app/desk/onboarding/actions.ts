"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { setAccountStatus } from "@/lib/accounts";
import { logAudit } from "@/lib/audit";

async function requireAdmin() {
  const session = await auth();
  return session?.user?.role === "admin" ? session : null;
}

export async function approveAccountAction(formData: FormData): Promise<void> {
  const session = await requireAdmin();
  if (!session) return;
  const id = String(formData.get("accountId") ?? "");
  if (!id) return;
  await setAccountStatus(id, "approved", session.user.accountId ?? null);
  await logAudit({ accountId: id, actor: session.user.accountId, action: "account_approved" });
  revalidatePath("/desk/onboarding");
  redirect("/desk/onboarding");
}

export async function rejectAccountAction(formData: FormData): Promise<void> {
  const session = await requireAdmin();
  if (!session) return;
  const id = String(formData.get("accountId") ?? "");
  if (!id) return;
  await setAccountStatus(id, "rejected", session.user.accountId ?? null);
  await logAudit({ accountId: id, actor: session.user.accountId, action: "account_rejected" });
  revalidatePath("/desk/onboarding");
  redirect("/desk/onboarding");
}
