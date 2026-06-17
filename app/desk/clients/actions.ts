"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import {
  createCompany,
  updateCompany,
  type CompanyKind,
  type CompanyStage,
} from "@/lib/companies";

async function requireAdmin() {
  const session = await auth();
  return session?.user?.role === "admin" ? session : null;
}
function s(fd: FormData, k: string): string {
  const v = fd.get(k);
  return typeof v === "string" ? v.trim() : "";
}

export async function createCompanyAction(formData: FormData): Promise<void> {
  const session = await requireAdmin();
  if (!session) return;
  const name = s(formData, "name");
  if (!name) return;
  await createCompany({
    name,
    domain: s(formData, "domain") || null,
    kind: (s(formData, "kind") || undefined) as CompanyKind | undefined,
    stage: (s(formData, "stage") || undefined) as CompanyStage | undefined,
    notes: s(formData, "notes") || null,
    ownerAccountId: session.user.accountId ?? null,
  });
  revalidatePath("/desk/clients");
}

export async function updateCompanyAction(formData: FormData): Promise<void> {
  if (!(await requireAdmin())) return;
  const id = s(formData, "id");
  if (!id) return;
  await updateCompany(id, {
    name: s(formData, "name") || undefined,
    domain: s(formData, "domain"),
    kind: (s(formData, "kind") || undefined) as CompanyKind | undefined,
    stage: (s(formData, "stage") || undefined) as CompanyStage | undefined,
    notes: s(formData, "notes"),
  });
  revalidatePath(`/desk/clients/${id}`);
  revalidatePath("/desk/clients");
}
