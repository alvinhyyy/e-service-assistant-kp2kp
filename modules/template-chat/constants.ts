import type { ChatTemplateCategory, ChatTemplateStatus } from "@/types";

export const CHAT_TEMPLATE_CATEGORY_ORDER: ChatTemplateCategory[] = [
  "GENERAL",
  "NPWP",
  "ACCOUNT_ACTIVATION",
  "BILLING",
  "FOLLOW_UP",
  "TROUBLESHOOTING",
];

export const CHAT_TEMPLATE_CATEGORY_LABELS: Record<
  ChatTemplateCategory,
  string
> = {
  GENERAL: "Umum",
  NPWP: "Pendaftaran NPWP",
  ACCOUNT_ACTIVATION: "Aktivasi Akun",
  BILLING: "Kode Billing",
  FOLLOW_UP: "Tindak Lanjut",
  TROUBLESHOOTING: "Penanganan Kendala",
};

export const CHAT_TEMPLATE_CATEGORY_DESCRIPTIONS: Record<
  ChatTemplateCategory,
  string
> = {
  GENERAL: "Template percakapan umum untuk membuka, menunggu, dan menutup layanan.",
  NPWP: "Template untuk membantu komunikasi awal seputar pendaftaran NPWP.",
  ACCOUNT_ACTIVATION:
    "Template untuk kendala aktivasi akun, email aktivasi, dan lupa password.",
  BILLING: "Template untuk arahan awal dan konfirmasi data kode billing.",
  FOLLOW_UP: "Template tindak lanjut saat dokumen atau informasi belum lengkap.",
  TROUBLESHOOTING:
    "Template arahan saat kendala perlu pemeriksaan petugas lebih lanjut.",
};

export const CHAT_TEMPLATE_STATUS_LABELS: Record<ChatTemplateStatus, string> = {
  ACTIVE: "Aktif",
  DRAFT: "Draf",
};

export const CHAT_TEMPLATE_FALLBACK_TEXT = {
  emptyTitle: "Template tidak ditemukan",
  emptyDescription:
    "Coba gunakan kata kunci lain atau pilih kategori yang berbeda.",
  copyHint: "Pastikan seluruh placeholder sudah diganti sebelum dikirim.",
  placeholderTitle: "Placeholder yang perlu diganti",
  noPlaceholder: "Tidak ada placeholder khusus pada template ini.",
} as const;

export const COMMON_TEMPLATE_PLACEHOLDERS = [
  "Nama Wajib Pajak",
  "Nama Petugas",
  "Dokumen yang Kurang",
  "Jenis Pembayaran",
  "Masa Pajak",
  "Nominal",
  "Waktu Tunggu",
  "Keterangan Tambahan",
] as const;
