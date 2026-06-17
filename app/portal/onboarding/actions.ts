"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { uploadBlob } from "@/lib/blob";
import { addKycDocument, type KycDocType, KYC_DOC_TYPES } from "@/lib/kyc";
import { recordAgreement, REQUIRED_AGREEMENTS } from "@/lib/agreements";
import { setAccountStatus } from "@/lib/accounts";
import { logAudit } from "@/lib/audit";

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = new Set(["application/pdf", "image/png", "image/jpeg"]);

export async function uploadKycAction(formData: FormData): Promise<void> {
  const session = await auth();
  const accountId = session?.user?.accountId;
  if (!accountId) return;

  const docType = String(formData.get("docType") ?? "other") as KycDocType;
  if (!KYC_DOC_TYPES.includes(docType)) return;

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return;
  if (file.size > MAX_BYTES || !ALLOWED.has(file.type)) return;

  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const blobPath = `${accountId}/${docType}-${Date.now()}-${safe}`;
  const buf = Buffer.from(await file.arrayBuffer());
  await uploadBlob("kyc-documents", blobPath, buf, file.type);
  await addKycDocument({
    accountId,
    docType,
    blobPath,
    originalFilename: file.name,
    contentType: file.type,
    size: file.size,
  });
  await logAudit({ accountId, actor: accountId, action: "kyc_upload", detail: { docType, blobPath } });
  revalidatePath("/portal/onboarding");
}

export async function acceptAgreementsAction(formData: FormData): Promise<void> {
  const session = await auth();
  const accountId = session?.user?.accountId;
  if (!accountId) return;

  // All required agreements must be checked.
  for (const a of REQUIRED_AGREEMENTS) {
    if (formData.get(`agree_${a.key}`) !== "on") return;
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const ua = h.get("user-agent") ?? null;
  for (const a of REQUIRED_AGREEMENTS) {
    await recordAgreement({ accountId, agreementKey: a.key, version: a.version, ip, userAgent: ua });
  }
  await setAccountStatus(accountId, "onboarded");
  await logAudit({ accountId, actor: accountId, action: "agreements_accepted", detail: { ip } });
  redirect("/portal");
}
