"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { createPerson, updatePerson } from "@/lib/people";

async function requireAdmin() {
  const session = await auth();
  return session?.user?.role === "admin" ? session : null;
}
function s(fd: FormData, k: string): string {
  const v = fd.get(k);
  return typeof v === "string" ? v.trim() : "";
}

export async function createPersonAction(formData: FormData): Promise<void> {
  if (!(await requireAdmin())) return;
  const fullName = s(formData, "fullName");
  if (!fullName) return;
  await createPerson({
    fullName,
    email: s(formData, "email") || null,
    phone: s(formData, "phone") || null,
    title: s(formData, "title") || null,
    companyId: s(formData, "companyId") || null,
    source: s(formData, "source") || null,
  });
  revalidatePath("/desk/people");
}

export async function updatePersonAction(formData: FormData): Promise<void> {
  if (!(await requireAdmin())) return;
  const id = s(formData, "id");
  if (!id) return;
  await updatePerson(id, {
    fullName: s(formData, "fullName") || undefined,
    email: s(formData, "email"),
    phone: s(formData, "phone"),
    title: s(formData, "title"),
    companyId: s(formData, "companyId") || undefined,
    notes: s(formData, "notes"),
  });
  revalidatePath(`/desk/people/${id}`);
  revalidatePath("/desk/people");
}
