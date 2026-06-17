"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { logActivity, type ActivityKind } from "@/lib/activity";
import { createTask, setTaskStatus, type RelatedType, type TaskStatus } from "@/lib/tasks";

async function actorId(): Promise<string | null> {
  const session = await auth();
  if (session?.user?.role !== "admin") return null;
  return session.user.accountId ?? "none";
}

function s(fd: FormData, k: string): string {
  const v = fd.get(k);
  return typeof v === "string" ? v.trim() : "";
}

export async function addActivityAction(formData: FormData): Promise<void> {
  const actor = await actorId();
  if (!actor) return;
  const body = s(formData, "body");
  const relatedType = s(formData, "relatedType") as RelatedType;
  const relatedId = s(formData, "relatedId");
  if (!body || !relatedType || !relatedId) return;
  await logActivity({
    kind: (s(formData, "kind") || "note") as ActivityKind,
    body,
    relatedType,
    relatedId,
    actorAccountId: actor === "none" ? null : actor,
  });
  revalidatePath(s(formData, "path") || "/desk");
}

export async function addTaskAction(formData: FormData): Promise<void> {
  const actor = await actorId();
  if (!actor) return;
  const title = s(formData, "title");
  if (!title) return;
  await createTask({
    title,
    dueDate: s(formData, "dueDate") || null,
    relatedType: (s(formData, "relatedType") || null) as RelatedType | null,
    relatedId: s(formData, "relatedId") || null,
    assigneeAccountId: actor === "none" ? null : actor,
  });
  revalidatePath(s(formData, "path") || "/desk");
}

export async function toggleTaskAction(formData: FormData): Promise<void> {
  const actor = await actorId();
  if (!actor) return;
  const id = s(formData, "id");
  if (!id) return;
  const next: TaskStatus = s(formData, "status") === "open" ? "done" : "open";
  await setTaskStatus(id, next);
  revalidatePath(s(formData, "path") || "/desk");
}
