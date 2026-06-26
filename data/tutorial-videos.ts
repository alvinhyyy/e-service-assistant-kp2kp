import type { TutorialVideo } from "@/types";

export const tutorialVideos: TutorialVideo[] = [
  {
    id: "tutorial-pendaftaran-npwp",
    serviceSlug: "pendaftaran-npwp",
    title: "Tutorial Pendaftaran NPWP",
    description:
      "Video tutorial pendaftaran NPWP akan ditambahkan setelah dikonfirmasi pihak KP2KP.",
    url: null,
    sourceLabel: null,
    status: "PENDING_CONFIRMATION",
    updatedAt: "2026-06-26",
  },
  {
    id: "tutorial-aktivasi-akun-coretax",
    serviceSlug: "aktivasi-akun-coretax",
    title: "Tutorial Aktivasi Akun Coretax",
    description:
      "Video tutorial aktivasi akun Coretax akan ditambahkan setelah dikonfirmasi pihak KP2KP.",
    url: null,
    sourceLabel: null,
    status: "PENDING_CONFIRMATION",
    updatedAt: "2026-06-26",
  },
  {
    id: "tutorial-pembuatan-kode-billing",
    serviceSlug: "pembuatan-kode-billing",
    title: "Tutorial Pembuatan Kode Billing",
    description:
      "Video tutorial pembuatan kode billing akan ditambahkan setelah dikonfirmasi pihak KP2KP.",
    url: null,
    sourceLabel: null,
    status: "PENDING_CONFIRMATION",
    updatedAt: "2026-06-26",
  },
];

export function getTutorialVideoByServiceSlug(
  serviceSlug: string,
): TutorialVideo | undefined {
  return tutorialVideos.find((video) => video.serviceSlug === serviceSlug);
}
