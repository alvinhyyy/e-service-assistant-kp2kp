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
    id: "template-npwp-informasi-awal",
    slug: "informasi-awal-pendaftaran-npwp",
    title: "Pendaftaran NPWP mandiri",
    category: "NPWP",
    description:
      "Arahan WhatsApp untuk Wajib Pajak yang menanyakan pendaftaran NPWP.",
    content:
      "Halo Kak, selamat pagi/siang/sore.\nTerima kasih telah menghubungi layanan kami.\n\nUntuk pendaftaran NPWP dapat dilakukan secara mandiri melalui website https://coretaxdjp.pajak.go.id/ atau datang langsung ke kantor pajak terdekat ya.\n\nSebelum melakukan pendaftaran, mohon siapkan:\n\n* Kartu Keluarga (KK)\n* Kartu Tanda Penduduk (KTP)\n* Alamat email aktif yang dapat diakses melalui HP dan pastikan kapasitas penyimpanan email tidak penuh\n* Nomor HP aktif yang telah terisi pulsa minimal Rp1.500 untuk menerima kode verifikasi melalui SMS\n\nApabila mengalami kendala selama proses pendaftaran, silakan menghubungi kami kembali atau datang ke kantor pajak terdekat.\nTerima kasih.",
    keywords: [
      "npwp",
      "pendaftaran",
      "registrasi",
      "ktp",
      "kk",
      "email",
      "sms",
      "pulsa",
    ],
    relatedServiceSlug: "pendaftaran-npwp",
    status: "ACTIVE",
    updatedAt: "2026-06-26",
  },
  {
    id: "template-npwp-belum-18-tahun",
    slug: "npwp-belum-18-tahun",
    title: "WP belum 18 tahun",
    category: "NPWP",
    description:
      "Arahan awal saat Wajib Pajak belum berusia 18 tahun dan menanyakan pendaftaran NPWP.",
    content:
      "Halo Kak, selamat pagi/siang/sore.\n\nUntuk saat ini, apabila belum berusia 18 tahun, pada umumnya belum dapat mendaftarkan NPWP secara mandiri.\n\nApabila NPWP diperlukan dalam waktu dekat, silakan dapat menggunakan NPWP orang tua atau digabungkan dengan orang tua sesuai ketentuan yang berlaku.\n\nJika masih ada yang ingin ditanyakan atau memerlukan informasi lebih lanjut, silakan menghubungi kami kembali.\nTerima kasih.",
    keywords: [
      "npwp",
      "belum 18 tahun",
      "di bawah umur",
      "npwp orang tua",
      "anak",
    ],
    relatedServiceSlug: "pendaftaran-npwp",
    status: "ACTIVE",
    updatedAt: "2026-06-29",
  },
  {
    id: "template-npwp-istri",
    slug: "pembuatan-npwp-istri",
    title: "Pembuatan NPWP istri",
    category: "NPWP",
    description:
      "Arahan awal untuk pertanyaan pendaftaran NPWP istri yang sudah menikah.",
    content:
      "Halo Kak, selamat pagi/siang/sore.\n\nApabila Ibu yang sudah menikah ingin mendaftarkan NPWP, mohon dipastikan terlebih dahulu bahwa suami telah terdaftar sebagai Wajib Pajak.\n\nSelanjutnya, mohon diinformasikan apakah kewajiban perpajakannya ingin:\n\n1. Digabung dengan suami; atau\n2. Dipisah dari suami.\n\nSilakan sampaikan pilihan tersebut agar kami dapat memberikan informasi mengenai proses pendaftaran yang sesuai.\nTerima kasih.",
    keywords: [
      "npwp istri",
      "istri",
      "menikah",
      "suami",
      "digabung",
      "dipisah",
    ],
    relatedServiceSlug: "pendaftaran-npwp",
    status: "ACTIVE",
    updatedAt: "2026-06-29",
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
    title: "Pembuatan kode billing",
    category: "BILLING",
    description:
      "Pesan pengantar saat kode billing telah dibuat dan dilampirkan.",
    content:
      "Halo Kak, selamat pagi/siang/sore.\n\nBerikut kami lampirkan kode billing dalam format PDF.\nMohon diteliti kembali data pada kode billing tersebut, seperti jenis pajak, masa/tahun pajak, nominal, dan identitas Wajib Pajak sebelum melakukan pembayaran.\n\nApabila terdapat data yang kurang sesuai atau masih ada yang ingin ditanyakan, silakan menghubungi kami kembali.\nTerima kasih.",
    keywords: [
      "billing",
      "kode billing",
      "pdf",
      "pembayaran",
      "masa pajak",
      "nominal",
    ],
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
