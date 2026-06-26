import type { ServiceStatus } from "@/types";

export const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  AVAILABLE: "Tersedia",
};

export const SERVICE_STATUS_VARIANTS: Record<
  ServiceStatus,
  "default" | "secondary" | "outline"
> = {
  AVAILABLE: "secondary",
};

export const SERVICE_FALLBACK_TEXT = {
  videoUnavailable: "Video tutorial belum ditambahkan.",
  officialUrlUnavailable: "Tautan layanan resmi belum dikonfigurasi.",
  estimatedTimeUnavailable: "Estimasi waktu belum ditentukan",
  disclaimer:
    "Portal ini merupakan panduan digital untuk peserta PKL/Magang dan bukan pengganti sistem resmi Coretax DJP atau arahan petugas yang berwenang.",
} as const;
