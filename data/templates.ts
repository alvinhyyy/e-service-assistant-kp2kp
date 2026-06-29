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
      "Selamat pagi/siang, Bapak/Ibu [Nama Wajib Pajak].\n\nTerima kasih telah menghubungi layanan KP2KP Banjarnegara. Saya [Nama Petugas] akan membantu sesuai informasi yang Bapak/Ibu sampaikan.",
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
    id: "template-aktivasi-panduan-awal-coretax",
    slug: "panduan-awal-aktivasi-akun-coretax",
    title: "Panduan awal aktivasi akun Coretax",
    category: "ACCOUNT_ACTIVATION",
    description:
      "Panduan pembuka untuk Wajib Pajak yang perlu mengaktifkan akun Coretax.",
    content:
      "Halo Kak, selamat pagi/siang/sore. 😊\n\nUntuk aktivasi akun Coretax dapat dilakukan secara mandiri melalui https://coretaxdjp.pajak.go.id/.\n\nSebelum memulai, mohon siapkan:\n📌 NPWP (16 digit) atau NIK yang telah dipadankan dengan NPWP.\n📌 Alamat email aktif yang dapat diakses.\n📌 Nomor HP aktif.\n\nApabila belum memiliki akun DJP Online:\n\n1. Pilih menu Aktivasi Akun Wajib Pajak.\n2. Masukkan NPWP/NIK, kemudian klik Cari.\n3. Isi alamat email dan nomor HP yang terdaftar, lalu lakukan verifikasi identitas (foto diri).\n4. Klik Simpan.\n5. Cek email untuk memperoleh kata sandi sementara.\n6. Login menggunakan kata sandi sementara tersebut, kemudian buat kata sandi baru dan Passphrase.\n\nApabila muncul keterangan \"Wajib Pajak Sudah Memiliki Akun Wajib Pajak\":\nSilakan pilih menu Lupa Kata Sandi, kemudian lakukan reset kata sandi melalui email atau nomor HP yang terdaftar. Setelah berhasil, buat kata sandi baru dan Passphrase, lalu login kembali.\n\nApabila selama proses aktivasi mengalami kendala (misalnya email atau nomor HP tidak dapat diverifikasi, kode verifikasi tidak diterima, atau data kontak sudah tidak dapat diakses), silakan menghubungi kami kembali atau datang ke KPP/KP2KP terdekat agar dapat dibantu oleh petugas.\n\nTerima kasih. 🙏",
    keywords: [
      "coretax",
      "aktivasi akun",
      "akun",
      "email",
      "nomor hp",
      "lupa kata sandi",
      "passphrase",
    ],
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
      "Halo Bapak/Ibu, selamat pagi/siang/sore. 😊\n\nApabila email aktivasi belum diterima, silakan lakukan pengecekan terlebih dahulu dengan cara berikut:\n\n* Pastikan alamat email yang digunakan sudah benar.\n* Periksa folder Inbox, Spam, Promosi, atau Junk Mail.\n* Pastikan kapasitas penyimpanan email tidak penuh.\n\nApabila email aktivasi tetap belum diterima dan Bapak/Ibu ingin mengganti alamat email yang terdaftar, perubahan email hanya dapat dilakukan dengan datang langsung ke KPP/KP2KP terdekat untuk dibantu oleh petugas.\n\nTerima kasih. 🙏",
    keywords: [
      "email aktivasi",
      "tidak masuk",
      "spam",
      "promosi",
      "junk mail",
      "ganti email",
      "coretax",
    ],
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
];
