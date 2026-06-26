import type { ServiceItem } from "@/types";
import { officialLinks } from "@/data/official-links";
import { getTutorialVideoByServiceSlug } from "@/data/tutorial-videos";

export const services: ServiceItem[] = [
  {
    id: "pendaftaran-npwp",
    slug: "pendaftaran-npwp",
    title: "Pendaftaran NPWP",
    shortDescription:
      "Panduan langkah pendaftaran NPWP untuk mendukung proses layanan perpajakan.",
    description:
      "Panduan ini membantu peserta PKL/Magang memahami persiapan dan alur umum pendaftaran NPWP. Gunakan sebagai referensi sebelum membantu Wajib Pajak melanjutkan proses di sistem resmi.",
    iconName: "file-text",
    href: "/layanan/pendaftaran-npwp",
    keywords: ["npwp", "pendaftaran", "Wajib Pajak", "daftar"],
    status: "AVAILABLE",
    estimatedTime: "30-60 menit",
    updatedAt: "2026-06-01",
    videoUrl: getTutorialVideoByServiceSlug("pendaftaran-npwp")?.url ?? null,
    officialUrl: officialLinks.npwpRegistration,
    requirements: [
      {
        id: "npwp-req-1",
        title: "Siapkan identitas Wajib Pajak",
        description:
          "Dokumen yang diperlukan perlu dikonfirmasi sesuai kondisi Wajib Pajak.",
      },
      {
        id: "npwp-req-2",
        title: "Siapkan alamat email aktif",
        description:
          "Email digunakan untuk kebutuhan proses layanan. Pastikan dapat diakses selama proses berlangsung.",
      },
      {
        id: "npwp-req-3",
        title: "Siapkan nomor telepon aktif",
        description:
          "Nomor telepon diperlukan untuk kebutuhan verifikasi atau komunikasi layanan.",
      },
      {
        id: "npwp-req-4",
        title: "Pastikan data sesuai dokumen",
        description:
          "Periksa kembali nama, alamat, dan informasi lain agar tidak terjadi perbedaan data.",
      },
    ],
    steps: [
      {
        id: "npwp-step-1",
        title: "Konfirmasi kebutuhan pendaftaran",
        description:
          "Pastikan Wajib Pajak memang perlu mendaftar NPWP sesuai arahan petugas.",
      },
      {
        id: "npwp-step-2",
        title: "Siapkan dokumen dan data",
        description:
          "Kumpulkan identitas, email, nomor telepon, dan informasi pendukung lain yang diminta.",
        note: "Daftar dokumen lengkap perlu dikonfirmasi dengan petugas KP2KP.",
      },
      {
        id: "npwp-step-3",
        title: "Isi data pada sistem resmi",
        description:
          "Bantu Wajib Pajak mengisi data dengan teliti sesuai dokumen yang tersedia.",
      },
      {
        id: "npwp-step-4",
        title: "Periksa kembali sebelum mengirim",
        description:
          "Pastikan tidak ada kesalahan pengetikan pada nama, alamat, email, dan nomor telepon.",
      },
      {
        id: "npwp-step-5",
        title: "Simpan bukti proses",
        description:
          "Catat langkah yang sudah dilakukan dan informasikan kepada petugas jika ada kendala.",
      },
    ],
    commonIssues: [
      {
        id: "npwp-issue-1",
        question: "Email sudah pernah digunakan",
        answer:
          "Periksa kembali apakah Wajib Pajak pernah mendaftar sebelumnya. Jika ragu, konfirmasikan dengan petugas sebelum melanjutkan.",
      },
      {
        id: "npwp-issue-2",
        question: "Data identitas tidak sesuai",
        answer:
          "Bandingkan kembali data yang diinput dengan dokumen resmi. Perbaiki data yang salah sebelum proses dilanjutkan.",
      },
      {
        id: "npwp-issue-3",
        question: "Proses belum dapat dilanjutkan",
        answer:
          "Catat pesan atau kendala yang muncul, lalu laporkan kepada petugas untuk pengecekan lebih lanjut.",
      },
    ],
  },
  {
    id: "aktivasi-akun-coretax",
    slug: "aktivasi-akun-coretax",
    title: "Aktivasi Akun Coretax",
    shortDescription:
      "Panduan aktivasi akun Coretax agar peserta PKL/Magang dapat membantu proses layanan.",
    description:
      "Panduan ini membantu peserta PKL/Magang memahami persiapan dan langkah umum aktivasi akun Coretax. Proses resmi tetap dilakukan melalui sistem Coretax DJP.",
    iconName: "user-check",
    href: "/layanan/aktivasi-akun-coretax",
    keywords: ["coretax", "aktivasi", "akun", "email", "password"],
    status: "AVAILABLE",
    estimatedTime: "20-45 menit",
    updatedAt: "2026-06-01",
    videoUrl:
      getTutorialVideoByServiceSlug("aktivasi-akun-coretax")?.url ?? null,
    officialUrl: officialLinks.accountActivation,
    requirements: [
      {
        id: "coretax-req-1",
        title: "Siapkan identitas",
        description:
          "Pastikan identitas yang digunakan sesuai dengan data yang terdaftar atau akan didaftarkan.",
      },
      {
        id: "coretax-req-2",
        title: "Pastikan email aktif dapat diakses",
        description:
          "Email diperlukan untuk proses aktivasi atau pemulihan akun.",
      },
      {
        id: "coretax-req-3",
        title: "Pastikan nomor telepon aktif",
        description:
          "Nomor telepon dapat diperlukan untuk verifikasi atau kebutuhan layanan.",
      },
      {
        id: "coretax-req-4",
        title: "Periksa folder spam jika email tidak masuk",
        description:
          "Email aktivasi terkadang masuk ke folder spam atau promosi.",
      },
    ],
    steps: [
      {
        id: "coretax-step-1",
        title: "Pastikan data akun sudah benar",
        description:
          "Periksa email, nomor telepon, dan identitas sebelum memulai aktivasi.",
      },
      {
        id: "coretax-step-2",
        title: "Buka proses aktivasi di sistem resmi",
        description:
          "Ikuti menu aktivasi akun sesuai petunjuk yang tersedia di sistem Coretax.",
        note: "Tautan resmi akan ditambahkan setelah dikonfirmasi instansi.",
      },
      {
        id: "coretax-step-3",
        title: "Periksa email aktivasi",
        description:
          "Buka email yang terdaftar dan cari pesan aktivasi. Periksa juga folder spam.",
      },
      {
        id: "coretax-step-4",
        title: "Selesaikan langkah aktivasi",
        description:
          "Ikuti instruksi pada email atau sistem hingga proses aktivasi selesai.",
      },
      {
        id: "coretax-step-5",
        title: "Gunakan lupa password jika akun sudah pernah didaftarkan",
        description:
          "Jika akun sudah ada tetapi password lupa, gunakan fitur pemulihan akun yang tersedia.",
      },
    ],
    commonIssues: [
      {
        id: "coretax-issue-1",
        question: "Email aktivasi tidak masuk",
        answer:
          "Periksa folder spam, tunggu beberapa saat, lalu pastikan alamat email yang digunakan benar. Jika masih belum masuk, konfirmasikan dengan petugas.",
      },
      {
        id: "coretax-issue-2",
        question: "Lupa password",
        answer:
          "Gunakan fitur lupa password pada sistem resmi. Pastikan email atau nomor telepon terdaftar masih dapat diakses.",
      },
      {
        id: "coretax-issue-3",
        question: "Email sudah tidak aktif",
        answer:
          "Perbarui atau ganti email sesuai arahan petugas sebelum melanjutkan proses aktivasi.",
      },
      {
        id: "coretax-issue-4",
        question: "Data akun tidak sesuai",
        answer:
          "Bandingkan kembali data yang diinput dengan dokumen resmi. Jika masih berbeda, laporkan kepada petugas untuk pengecekan.",
      },
    ],
  },
  {
    id: "pembuatan-kode-billing",
    slug: "pembuatan-kode-billing",
    title: "Pembuatan Kode Billing",
    shortDescription:
      "Panduan pembuatan kode billing untuk kebutuhan pembayaran layanan perpajakan.",
    description:
      "Panduan ini membantu peserta PKL/Magang memahami persiapan dan langkah umum pembuatan kode billing. Jenis pembayaran dan nominal harus dikonfirmasi dengan petugas.",
    iconName: "receipt",
    href: "/layanan/pembuatan-kode-billing",
    keywords: ["billing", "kode billing", "pembayaran", "tagihan"],
    status: "AVAILABLE",
    estimatedTime: "15-30 menit",
    updatedAt: "2026-06-01",
    videoUrl:
      getTutorialVideoByServiceSlug("pembuatan-kode-billing")?.url ?? null,
    officialUrl: officialLinks.billing,
    requirements: [
      {
        id: "billing-req-1",
        title: "Pastikan akun dapat digunakan",
        description:
          "Akun Coretax harus sudah aktif dan dapat diakses sebelum membuat kode billing.",
      },
      {
        id: "billing-req-2",
        title: "Pastikan jenis pembayaran sudah diketahui",
        description:
          "Konfirmasikan jenis pembayaran yang diminta dengan petugas sebelum melanjutkan.",
      },
      {
        id: "billing-req-3",
        title: "Pastikan masa pajak dan nominal telah dikonfirmasi",
        description:
          "Jangan menentukan jenis pajak atau nominal tanpa arahan petugas.",
      },
    ],
    steps: [
      {
        id: "billing-step-1",
        title: "Konfirmasi kebutuhan billing",
        description:
          "Pastikan jenis pembayaran, masa pajak, dan nominal sudah jelas dari petugas.",
      },
      {
        id: "billing-step-2",
        title: "Masuk ke sistem resmi",
        description:
          "Gunakan akun yang sudah aktif untuk membuka menu pembuatan kode billing.",
      },
      {
        id: "billing-step-3",
        title: "Isi data billing dengan teliti",
        description:
          "Masukkan informasi sesuai arahan petugas. Periksa kembali sebelum menyimpan.",
        note: "Kesalahan pemilihan jenis pembayaran perlu dikonfirmasi ulang.",
      },
      {
        id: "billing-step-4",
        title: "Simpan dan catat kode billing",
        description:
          "Setelah kode billing terbentuk, simpan bukti dan informasikan kepada petugas jika diperlukan.",
      },
    ],
    commonIssues: [
      {
        id: "billing-issue-1",
        question: "Salah memilih jenis pembayaran",
        answer:
          "Batalkan atau perbaiki sesuai arahan petugas. Jangan menebak jenis pembayaran tanpa konfirmasi.",
      },
      {
        id: "billing-issue-2",
        question: "Nominal belum dikonfirmasi",
        answer:
          "Konfirmasikan nominal terlebih dahulu dengan petugas sebelum melanjutkan pembuatan kode billing.",
      },
      {
        id: "billing-issue-3",
        question: "Kode billing tidak ditemukan",
        answer:
          "Periksa kembali riwayat billing pada sistem atau catat waktu pembuatan, lalu laporkan kepada petugas jika masih belum ditemukan.",
      },
    ],
  },
];

export const mainServices = services;
