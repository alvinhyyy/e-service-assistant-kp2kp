import type { SearchFilterType, SearchResultType } from "@/types";

export const SEARCH_RESULT_TYPE_LABELS: Record<SearchResultType, string> = {
  SERVICE: "Layanan",
  FAQ: "FAQ",
  CHAT_TEMPLATE: "Template Chat",
};

export const SEARCH_FILTER_LABELS: Record<SearchFilterType, string> = {
  ALL: "Semua",
  SERVICE: SEARCH_RESULT_TYPE_LABELS.SERVICE,
  FAQ: SEARCH_RESULT_TYPE_LABELS.FAQ,
  CHAT_TEMPLATE: SEARCH_RESULT_TYPE_LABELS.CHAT_TEMPLATE,
};

export const SEARCH_FILTER_ORDER: SearchFilterType[] = [
  "ALL",
  "SERVICE",
  "FAQ",
  "CHAT_TEMPLATE",
];

export const SEARCH_SYNONYMS: Record<string, string[]> = {
  npwp: ["nomor pokok Wajib Pajak", "pendaftaran pajak"],
  aktivasi: ["aktifkan akun", "aktivasi akun", "akun coretax"],
  billing: ["kode billing", "pembayaran", "tagihan"],
  email: ["surel", "email tidak masuk"],
  sms: ["kode verifikasi sms", "otp sms"],
  kk: ["kartu keluarga", "nomor kk"],
  foto: ["validasi foto", "foto tidak valid"],
  pulsa: ["sms tidak masuk", "kode verifikasi sms"],
  smartfren: ["sms tidak masuk", "provider"],
  axis: ["sms tidak masuk", "provider"],
  pinjaman: ["aktivasi pinjaman", "pengaktifan kembali"],
  password: ["kata sandi", "lupa password"],
  whatsapp: ["wa", "chat", "pesan"],
};

export const POPULAR_SEARCH_KEYWORDS = [
  "NPWP",
  "Aktivasi akun",
  "Kode billing",
  "Email tidak masuk",
  "Lupa password",
  "Template chat",
  "Ibu kandung",
  "Status pekerjaan",
  "Kode verifikasi SMS",
  "SMS tidak masuk",
  "Pulsa",
  "Smartfren",
  "Axis",
  "Detail alamat",
  "Kode pengawasan",
  "Mark address",
  "Foto tidak valid",
  "Surat pernyataan",
  "WP potensial",
  "Pinjaman",
  "NPWP istri",
  "Belum 18 tahun",
] as const;

export const SEARCH_EMPTY_STATE = {
  title: "Hasil tidak ditemukan",
  description: "Tidak ada panduan yang cocok dengan kata kunci tersebut.",
} as const;
