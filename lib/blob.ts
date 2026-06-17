import "server-only";
import {
  BlobServiceClient,
  BlobSASPermissions,
  SASProtocol,
} from "@azure/storage-blob";

// Lazy Azure Blob client. Private containers: kyc-documents, signed-agreements, resumes.
// Admin review uses short-lived SAS download URLs (never public access).
// Required env: AZURE_STORAGE_CONNECTION_STRING (see KYC_ONBOARDING_PLAN.md).
let service: BlobServiceClient | null = null;

function getService(): BlobServiceClient {
  if (service) return service;
  const conn = process.env.AZURE_STORAGE_CONNECTION_STRING;
  if (!conn) {
    throw new Error("AZURE_STORAGE_CONNECTION_STRING is not set (see KYC_ONBOARDING_PLAN.md).");
  }
  service = BlobServiceClient.fromConnectionString(conn);
  return service;
}

/** Upload bytes to a private container; returns the blob path stored in the DB. */
export async function uploadBlob(
  container: string,
  blobPath: string,
  data: Buffer | Uint8Array,
  contentType: string
): Promise<string> {
  const block = getService().getContainerClient(container).getBlockBlobClient(blobPath);
  await block.uploadData(data, { blobHTTPHeaders: { blobContentType: contentType } });
  return blobPath;
}

/** Short-lived read-only SAS URL for admin review of a private blob. */
export async function getSignedDownloadUrl(
  container: string,
  blobPath: string,
  expiresInMinutes = 15
): Promise<string> {
  const block = getService().getContainerClient(container).getBlockBlobClient(blobPath);
  return block.generateSasUrl({
    permissions: BlobSASPermissions.parse("r"),
    expiresOn: new Date(Date.now() + expiresInMinutes * 60_000),
    protocol: SASProtocol.Https,
  });
}
