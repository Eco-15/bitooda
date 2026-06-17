import "server-only";
import { query } from "@/lib/db";

export type KycDocType = "gov_id" | "proof_address" | "entity_formation" | "other";
export const KYC_DOC_TYPES: KycDocType[] = ["gov_id", "proof_address", "entity_formation", "other"];
export const KYC_DOC_LABELS: Record<KycDocType, string> = {
  gov_id: "Government ID",
  proof_address: "Proof of address",
  entity_formation: "Entity formation",
  other: "Other",
};

export interface KycDocument {
  id: string;
  account_id: string;
  doc_type: KycDocType;
  blob_path: string;
  original_filename: string | null;
  content_type: string | null;
  size: string | null;
  status: string;
  uploaded_at: string;
}

export async function addKycDocument(input: {
  accountId: string;
  docType: KycDocType;
  blobPath: string;
  originalFilename?: string | null;
  contentType?: string | null;
  size?: number | null;
}): Promise<KycDocument> {
  const { rows } = await query<KycDocument>(
    `insert into kyc_documents (account_id, doc_type, blob_path, original_filename, content_type, size)
     values ($1, $2, $3, $4, $5, $6) returning *`,
    [input.accountId, input.docType, input.blobPath, input.originalFilename ?? null, input.contentType ?? null, input.size ?? null]
  );
  return rows[0];
}

export async function listKycDocuments(accountId: string): Promise<KycDocument[]> {
  const { rows } = await query<KycDocument>(
    `select * from kyc_documents where account_id = $1 order by uploaded_at desc`,
    [accountId]
  );
  return rows;
}
