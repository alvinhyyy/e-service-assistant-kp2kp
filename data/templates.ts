import type { ChatTemplate } from "@/types";

export const chatTemplates: ChatTemplate[] = [
  {
    id: "template-general-salam-pembuka",
    slug: "salam-pembuka-pelayanan",
    title: "Salam pembuka pelayanan",
    category: "GENERAL",
    description:
      "Pembuka percakapan untuk menyambut Wajib Pajak dengan sopan sebelum layanan dimulai.",
    content:
      "Selamat pagi/siang, Bapak/Ibu [Nama Wajib Pajak].\n\nTerima kasih telah menghubungi layanan KP2KP Banjarnegara. Saya [Nama Petugas] akan membantu sesuai informasi yang Bapak/Ibu sampaikan.\n\nMohon disesuaikan kembali isi pesan ini dengan layanan yang sedang ditangani sebelum dikirim.",
    keywords: ["salam", "pembuka", "pelayanan", "awal chat"],
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-general-menunggu-pengecekan",
    slug: "permintaan-menunggu-pengecekan",
    title: "Permintaan menunggu pengecekan",
    category: "GENERAL",
    description:
      "Digunakan saat petugas perlu memeriksa informasi melalui sistem atau dokumen pendukung.",
    content:
      "Baik, Bapak/Ibu [Nama Wajib Pajak].\n\nMohon menunggu sekitar [Waktu Tunggu] karena kami perlu melakukan pengecekan terlebih dahulu. Kami akan memberikan informasi lanjutan setelah proses pengecekan selesai.\n\nPastikan pesan ini disesuaikan dengan kondisi layanan sebelum dikirim.",
    keywords: ["menunggu", "pengecekan", "proses", "sistem"],
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-general-penutup-pelayanan",
    slug: "penutup-pelayanan",
    title: "Penutup pelayanan",
    category: "GENERAL",
    description:
      "Penutup percakapan setelah informasi layanan selesai diberikan.",
    content:
      "Terima kasih, Bapak/Ibu [Nama Wajib Pajak].\n\nInformasi yang kami sampaikan bersifat panduan awal. Apabila masih ada kendala, Bapak/Ibu dapat menghubungi kembali layanan kami atau berkonsultasi dengan petugas.\n\nMohon pastikan seluruh informasi penting sudah sesuai sebelum percakapan ditutup.",
    keywords: ["penutup", "selesai", "terima kasih", "akhir chat"],
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-npwp-informasi-awal",
    slug: "informasi-awal-pendaftaran-npwp",
    title: "Informasi awal pendaftaran NPWP",
    category: "NPWP",
    description:
      "Arahan singkat untuk Wajib Pajak yang menanyakan pendaftaran NPWP.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], untuk pendaftaran NPWP, silakan siapkan data identitas dan dokumen pendukung sesuai jenis Wajib Pajak.\n\nPetugas akan membantu memberikan arahan umum, namun kelengkapan dan kebenaran data tetap harus diperiksa melalui sistem resmi.\n\nSilakan sesuaikan template ini dengan kebutuhan layanan sebelum dikirim.",
    keywords: ["npwp", "pendaftaran", "registrasi", "dokumen"],
    relatedServiceSlug: "pendaftaran-npwp",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-npwp-lengkapi-data",
    slug: "permintaan-melengkapi-data-pendaftaran",
    title: "Permintaan melengkapi data pendaftaran",
    category: "NPWP",
    description:
      "Meminta Wajib Pajak melengkapi dokumen pendaftaran tanpa menyalahkan.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], berdasarkan pengecekan awal, masih ada informasi atau dokumen yang perlu dilengkapi, yaitu [Dokumen yang Kurang].\n\nMohon Bapak/Ibu melengkapi dokumen tersebut agar proses pendaftaran dapat ditinjau kembali oleh petugas.\n\nJangan mencantumkan data pribadi sensitif pada portal ini. Sesuaikan pesan sebelum dikirim.",
    keywords: ["npwp", "data kurang", "dokumen kurang", "lengkapi"],
    relatedServiceSlug: "pendaftaran-npwp",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-aktivasi-panduan-awal-coretax",
    slug: "panduan-awal-aktivasi-akun-coretax",
    title: "Panduan awal aktivasi akun Coretax",
    category: "ACCOUNT_ACTIVATION",
    description:
      "Panduan pembuka untuk Wajib Pajak yang perlu mengaktifkan akun Coretax.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], untuk aktivasi akun Coretax, silakan pastikan alamat email yang digunakan masih aktif dan dapat diakses.\n\nIkuti instruksi aktivasi pada sistem resmi. Jika terdapat kendala, sampaikan jenis kendalanya tanpa mengirim kata sandi atau kode OTP.\n\nTemplate ini harus disesuaikan dengan kondisi Bapak/Ibu sebelum dikirim.",
    keywords: ["coretax", "aktivasi akun", "akun", "email"],
    relatedServiceSlug: "aktivasi-akun-coretax",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-aktivasi-email-tidak-masuk",
    slug: "solusi-awal-email-aktivasi-tidak-masuk",
    title: "Solusi awal email aktivasi tidak masuk",
    category: "ACCOUNT_ACTIVATION",
    description:
      "Arahan aman saat Wajib Pajak belum menerima email aktivasi.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], apabila email aktivasi belum diterima, silakan cek folder inbox, spam, promosi, atau junk mail terlebih dahulu.\n\nPastikan alamat email yang digunakan sudah sesuai dengan data pada sistem. Jika masih belum masuk, petugas dapat membantu melakukan pengecekan lanjutan.\n\nJangan mengirimkan kode OTP atau kata sandi melalui chat.",
    keywords: ["email aktivasi", "tidak masuk", "spam", "coretax"],
    relatedServiceSlug: "aktivasi-akun-coretax",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-aktivasi-lupa-password",
    slug: "arahan-lupa-password",
    title: "Arahan lupa password",
    category: "ACCOUNT_ACTIVATION",
    description:
      "Mengarahkan Wajib Pajak yang lupa password tanpa meminta data rahasia.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], apabila lupa password, silakan gunakan fitur lupa password pada sistem resmi Coretax.\n\nIkuti petunjuk yang dikirimkan melalui email terdaftar. Petugas tidak akan meminta password, kode OTP, atau akses akun Bapak/Ibu.\n\nSesuaikan pesan ini dengan kendala yang disampaikan sebelum dikirim.",
    keywords: ["lupa password", "kata sandi", "reset", "coretax"],
    relatedServiceSlug: "aktivasi-akun-coretax",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-billing-informasi-awal",
    slug: "informasi-awal-pembuatan-kode-billing",
    title: "Informasi awal pembuatan kode billing",
    category: "BILLING",
    description:
      "Informasi awal untuk membantu Wajib Pajak memahami pembuatan kode billing.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], untuk pembuatan kode billing, siapkan informasi [Jenis Pembayaran], [Masa Pajak], dan [Nominal] sesuai arahan petugas.\n\nPastikan data pembayaran diperiksa kembali sebelum kode billing dibuat. Petugas dapat membantu memberi arahan umum sesuai kondisi layanan.\n\nGanti seluruh placeholder sebelum pesan dikirim.",
    keywords: ["billing", "kode billing", "pembayaran", "masa pajak"],
    relatedServiceSlug: "pembuatan-kode-billing",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-billing-konfirmasi-data",
    slug: "permintaan-konfirmasi-data-billing",
    title: "Permintaan konfirmasi data billing",
    category: "BILLING",
    description:
      "Meminta konfirmasi data billing sebelum proses dilanjutkan.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], sebelum proses kode billing dilanjutkan, mohon periksa kembali informasi berikut:\n\nJenis pembayaran: [Jenis Pembayaran]\nMasa pajak: [Masa Pajak]\nNominal: [Nominal]\n\nPastikan data sudah sesuai dengan arahan petugas. Template ini tidak menyatakan data benar sebelum pengecekan selesai.",
    keywords: ["billing", "konfirmasi", "nominal", "jenis pembayaran"],
    relatedServiceSlug: "pembuatan-kode-billing",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-follow-up-dokumen-belum-lengkap",
    slug: "follow-up-dokumen-belum-lengkap",
    title: "Follow-up dokumen belum lengkap",
    category: "FOLLOW_UP",
    description:
      "Tindak lanjut sopan ketika dokumen pendukung belum lengkap.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], kami ingin mengingatkan bahwa dokumen [Dokumen yang Kurang] masih perlu dilengkapi agar layanan dapat ditinjau kembali.\n\nSilakan lengkapi dokumen tersebut sesuai arahan petugas. Jika ada kendala dalam menyiapkan dokumen, Bapak/Ibu dapat menyampaikan kendalanya secara umum tanpa mengirim data pribadi sensitif.",
    keywords: ["follow up", "dokumen", "belum lengkap", "tindak lanjut"],
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-kendala-hubungi-petugas",
    slug: "arahan-menghubungi-petugas-untuk-kendala",
    title: "Arahan menghubungi petugas untuk kendala lanjutan",
    category: "TROUBLESHOOTING",
    description:
      "Arahan saat kendala tidak dapat diselesaikan melalui panduan awal.",
    content:
      "Bapak/Ibu [Nama Wajib Pajak], kendala yang Bapak/Ibu sampaikan memerlukan pengecekan lanjutan oleh petugas.\n\nMohon sampaikan ringkasan kendala, layanan yang digunakan, dan waktu kejadian secara umum. Jangan mengirim kata sandi, kode OTP, NIK, NPWP, atau data pribadi lain melalui portal ini.\n\nPesan ini perlu disesuaikan dengan kondisi layanan sebelum dikirim.",
    keywords: ["kendala", "troubleshooting", "petugas", "lanjutan"],
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
];
