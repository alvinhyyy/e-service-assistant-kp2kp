import type { FaqCategory, FaqStatus } from "@/types";

export const FAQ_CATEGORY_ORDER: FaqCategory[] = [
  "GENERAL",
  "NPWP",
  "ACCOUNT_ACTIVATION",
  "BILLING",
  "TECHNICAL",
  "SERVICE_GUIDANCE",
];

export const FAQ_CATEGORY_LABELS: Record<FaqCategory, string> = {
  GENERAL: "Umum",
  NPWP: "Pendaftaran NPWP",
  ACCOUNT_ACTIVATION: "Aktivasi Akun",
  BILLING: "Kode Billing",
  TECHNICAL: "Kendala Teknis",
  SERVICE_GUIDANCE: "Panduan Pelayanan",
};

export const FAQ_CATEGORY_DESCRIPTIONS: Record<FaqCategory, string> = {
  GENERAL: "Pertanyaan umum tentang fungsi portal dan batas penggunaannya.",
  NPWP: "Panduan awal seputar pendaftaran NPWP dan dokumen pendukung.",
  ACCOUNT_ACTIVATION:
    "Pertanyaan umum seputar aktivasi akun, email, dan password Coretax.",
  BILLING: "Pertanyaan awal seputar pembuatan dan pengecekan kode billing.",
  TECHNICAL: "Arahan awal ketika sistem atau halaman layanan mengalami kendala.",
  SERVICE_GUIDANCE:
    "Batasan pelayanan, keamanan data, dan kapan perlu eskalasi ke petugas.",
};

export const FAQ_STATUS_LABELS: Record<FaqStatus, string> = {
  ACTIVE: "Aktif",
  DRAFT: "Draf",
};

export const FAQ_FALLBACK_TEXT = {
  emptyTitle: "FAQ tidak ditemukan",
  emptyDescription:
    "Coba gunakan kata kunci lain atau pilih kategori yang berbeda.",
  resetSearch: "Reset pencarian",
} as const;
