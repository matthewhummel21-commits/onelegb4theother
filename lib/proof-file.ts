export const MAX_PROOF_BYTES = 10 * 1024 * 1024;

export const PROOF_FILE_ACCEPT =
  ".jpg,.jpeg,.png,.heic,.heif,.webp,.pdf,image/jpeg,image/png,image/heic,image/heif,image/webp,application/pdf";

export const PROOF_FILE_ERROR =
  "Upload one proof photo or PDF: JPG, PNG, HEIC, WebP, or PDF, up to 10 MB.";

type ProofKind = "jpg" | "png" | "webp" | "pdf" | "heic";

const EXTENSION_KIND: Record<string, ProofKind> = {
  jpg: "jpg",
  jpeg: "jpg",
  png: "png",
  webp: "webp",
  pdf: "pdf",
  heic: "heic",
  heif: "heic",
};

const HEIC_BRANDS = new Set(["heic", "heix", "heif", "mif1", "msf1", "hevc", "hevx"]);

export function proofExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() || "";
}

export function detectProofKind(bytes: Uint8Array): ProofKind | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpg";
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "png";
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "webp";
  }
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46
  ) {
    return "pdf";
  }
  if (bytes.length >= 12) {
    const brand = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
    const major = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
    if (brand === "ftyp" && HEIC_BRANDS.has(major)) return "heic";
  }
  return null;
}

export function validateProofUpload(filename: string, size: number, bytes: Uint8Array): string | null {
  if (size <= 0 || size > MAX_PROOF_BYTES) return PROOF_FILE_ERROR;
  const expected = EXTENSION_KIND[proofExtension(filename)];
  const detected = detectProofKind(bytes);
  if (!expected || !detected || expected !== detected) return PROOF_FILE_ERROR;
  return null;
}

export function proofContentType(kind: ProofKind): string {
  switch (kind) {
    case "jpg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "pdf":
      return "application/pdf";
    case "heic":
      return "image/heic";
  }
}
