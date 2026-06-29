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
      "Panduan ini membantu peserta PKL/Magang mendampingi pendaftaran NPWP orang pribadi melalui Coretax DJP. Gunakan sebagai referensi kerja dan konsultasikan kepada petugas apabila terdapat kendala atau kondisi khusus.",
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
        title: "Nomor Induk Kependudukan (NIK) dari KTP.",
        description:
          "Pastikan NIK sesuai dengan KTP Wajib Pajak.",
      },
      {
        id: "npwp-req-2",
        title: "Nomor Kartu Keluarga (KK).",
        description:
          "Nomor KK diperlukan untuk proses verifikasi identitas.",
      },
      {
        id: "npwp-req-3",
        title: "Alamat email aktif.",
        description:
          "Email harus dapat diakses dan kapasitas penyimpanannya tidak penuh.",
      },
      {
        id: "npwp-req-4",
        title:
          "Nomor handphone aktif yang memiliki pulsa untuk menerima SMS verifikasi.",
        description:
          "Nomor handphone perlu aktif dan memiliki pulsa untuk menerima SMS verifikasi.",
      },
    ],
    steps: [
      {
        id: "npwp-step-1",
        title: "Buka situs resmi Coretax DJP",
        description:
          "Buka browser seperti Chrome, Safari, atau browser lain di HP/laptop, lalu kunjungi situs resmi Coretax DJP di https://coretaxdjp.pajak.go.id/.",
      },
      {
        id: "npwp-step-2",
        title: "Pilih menu daftar",
        description:
          "Pada halaman login, klik tombol Daftar atau Pengguna Baru Daftar di Sini.",
      },
      {
        id: "npwp-step-3",
        title: "Pilih jenis Wajib Pajak",
        description:
          "Pilih jenis Wajib Pajak Perorangan.",
      },
      {
        id: "npwp-step-4",
        title: "Pilih aktivasi NIK",
        description:
          "Jika muncul pertanyaan apakah sudah memiliki NIK, pilih Ya, lalu pilih opsi pendaftaran untuk Aktivasi NIK.",
      },
      {
        id: "npwp-step-5",
        title: "Isi formulir identitas",
        description:
          "Isi formulir identitas diri seperti NIK, nama lengkap, tempat tanggal lahir, status perkawinan, agama, pekerjaan, nama ibu kandung, dan nomor KK. Setelah itu klik Verifikasi.",
      },
      {
        id: "npwp-step-6",
        title: "Verifikasi email dan nomor handphone",
        description:
          "Setelah NIK divalidasi oleh Dukcapil, masukkan alamat email dan nomor handphone. Sistem akan mengirimkan kode verifikasi/OTP untuk dimasukkan ke sistem.",
      },
      {
        id: "npwp-step-7",
        title: "Lengkapi data ekonomi",
        description:
          "Lengkapi data ekonomi atau sumber penghasilan. Jika ragu, tanyakan kepada Wajib Pajak pekerjaan saat ini sebagai apa.",
      },
      {
        id: "npwp-step-8",
        title: "Lengkapi alamat dan titik lokasi",
        description:
          "Lengkapi alamat lengkap sesuai KTP. Tandai titik lokasi domisili pada peta yang tersedia di layar.",
      },
      {
        id: "npwp-step-9",
        title: "Validasi foto wajah",
        description:
          "Ikuti proses validasi foto wajah sesuai KTP untuk melengkapi verifikasi identitas.",
      },
      {
        id: "npwp-step-10",
        title: "Ajukan permohonan",
        description:
          "Centang kotak pernyataan terkait kebenaran data, lalu klik Ajukan Permohonan.",
      },
    ],
    additionalSections: [
      {
        id: "npwp-after-submission",
        title: "Setelah Pengajuan",
        items: [
          "Jika pengajuan berhasil, sistem akan mengirimkan pemberitahuan ke email terdaftar.",
          "Kartu NPWP elektronik dan Surat Keterangan Terdaftar (SKT) akan dikirimkan ke email terdaftar.",
          "Email terdaftar juga dapat memuat Surat Penerbitan Akun yang berisi password sementara untuk login dan mengelola akun perpajakan Wajib Pajak di Coretax DJP.",
        ],
      },
      {
        id: "npwp-service-note",
        title: "Catatan untuk Peserta PKL/Magang",
        items: [
          "Jika terdapat kendala, kondisi khusus, atau data yang tidak sesuai, peserta PKL/Magang harus berkonsultasi kepada petugas yang berwenang sebelum memberikan informasi lanjutan kepada Wajib Pajak.",
        ],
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
      "Aktivasi akun Coretax dapat dilakukan secara online melalui portal resmi https://coretaxdjp.pajak.go.id/. Siapkan NPWP atau NIK yang telah dipadankan, pastikan email yang digunakan aktif, dan ikuti langkah sesuai kondisi Wajib Pajak.",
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
        title: "NPWP 16 digit atau NIK yang telah dipadankan",
        description:
          "Gunakan identitas sesuai kondisi Wajib Pajak.",
      },
      {
        id: "coretax-req-2",
        title: "Email aktif yang dapat diakses",
        description:
          "Email diperlukan untuk proses aktivasi atau pemulihan akun.",
      },
      {
        id: "coretax-req-3",
        title: "Nomor handphone terdaftar",
        description:
          "Nomor telepon dapat diperlukan untuk verifikasi atau kebutuhan layanan.",
      },
      {
        id: "coretax-req-4",
        title: "Akses ke email atau nomor HP untuk verifikasi",
        description:
          "Periksa inbox, spam, promosi, atau SMS sesuai tujuan konfirmasi yang dipilih.",
      },
    ],
    steps: [
      {
        id: "coretax-step-1",
        group: "Cara 1: Jika Belum Memiliki Akun DJP Online",
        title: "Pilih aktivasi akun",
        description:
          "Jika belum memiliki akun DJP Online, kunjungi situs Coretax DJP dan pilih opsi Aktivasi Akun Wajib Pajak.",
      },
      {
        id: "coretax-step-2",
        group: "Cara 1: Jika Belum Memiliki Akun DJP Online",
        title: "Cari data Wajib Pajak",
        description:
          "Centang kotak pertanyaan Apakah Wajib Pajak sudah terdaftar, masukkan NPWP 16 digit atau NIK, lalu klik Cari.",
      },
      {
        id: "coretax-step-3",
        group: "Cara 1: Jika Belum Memiliki Akun DJP Online",
        title: "Verifikasi kontak dan identitas",
        description:
          "Isi detail kontak berupa email dan nomor ponsel yang sebelumnya terdaftar di DJP Online, lalu lakukan verifikasi identitas atau foto diri sesuai petunjuk.",
      },
      {
        id: "coretax-step-4",
        group: "Cara 1: Jika Belum Memiliki Akun DJP Online",
        title: "Simpan permohonan",
        description:
          "Centang pernyataan dan klik Simpan.",
      },
      {
        id: "coretax-step-5",
        group: "Cara 1: Jika Belum Memiliki Akun DJP Online",
        title: "Login dengan kata sandi sementara",
        description:
          "Periksa email terdaftar untuk mendapatkan Surat Penerbitan Akun Wajib Pajak, lalu login kembali menggunakan kata sandi sementara.",
      },
      {
        id: "coretax-step-6",
        group: "Cara 1: Jika Belum Memiliki Akun DJP Online",
        title: "Buat kata sandi baru",
        description:
          "Buat kata sandi baru minimal 8 karakter dengan kombinasi angka dan huruf/karakter spesial, atur passphrase, lalu klik Simpan.",
      },
      {
        id: "coretax-step-7",
        group: "Cara 2: Jika Sudah Terdaftar di DJP Online / Menggunakan Lupa Kata Sandi",
        groupDescription:
          "Jika Wajib Pajak sudah terdaftar di DJP sebelumnya dan sistem menampilkan keterangan Wajib Pajak Sudah Memiliki Akun Wajib Pajak, gunakan opsi alternatif berikut.",
        title: "Pilih lupa kata sandi",
        description:
          "Buka laman Coretax DJP dan klik tombol Lupa Kata Sandi.",
      },
      {
        id: "coretax-step-8",
        group: "Cara 2: Jika Sudah Terdaftar di DJP Online / Menggunakan Lupa Kata Sandi",
        title: "Pilih tujuan konfirmasi",
        description:
          "Masukkan NPWP 16 digit atau NIK, lalu pilih tujuan konfirmasi melalui email atau nomor HP terdaftar.",
      },
      {
        id: "coretax-step-9",
        group: "Cara 2: Jika Sudah Terdaftar di DJP Online / Menggunakan Lupa Kata Sandi",
        title: "Reset kata sandi",
        description:
          "Klik tautan yang dikirimkan oleh sistem ke email/HP untuk melakukan reset kata sandi.",
      },
      {
        id: "coretax-step-10",
        group: "Cara 2: Jika Sudah Terdaftar di DJP Online / Menggunakan Lupa Kata Sandi",
        title: "Login kembali",
        description:
          "Buat kata sandi baru dan passphrase, lalu login kembali.",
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
      "Ikuti langkah-langkah ringkas berikut untuk membuat kode billing pajak di Coretax.",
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
        title: "Login ke Coretax DJP",
        description:
          "Login ke portal Wajib Pajak/Coretax DJP menggunakan NIK/NPWP 16 digit dan password.",
        note: "Catatan internal: pada kondisi pelayanan tertentu biasanya menggunakan akun petugas melalui intranet.",
      },
      {
        id: "billing-step-2",
        title: "Buka menu pembayaran",
        description:
          "Masuk ke menu Pembayaran, lalu pilih submenu Layanan Pembuatan Kode Billing Secara Mandiri.",
      },
      {
        id: "billing-step-3",
        title: "Periksa identitas Wajib Pajak",
        description:
          "Pastikan data identitas Wajib Pajak seperti nama dan alamat yang terisi otomatis sudah sesuai dengan profil Wajib Pajak.",
      },
      {
        id: "billing-step-4",
        title: "Isi detail pembayaran",
        description:
          "Isi detail pembayaran seperti Kode Akun Pajak (KAP), Kode Jenis Setoran (KJS), masa pajak, tahun pajak, dan nominal pembayaran sesuai jenis pajak yang ingin dibayar. Pastikan detailnya sesuai arahan petugas atau kebutuhan Wajib Pajak.",
        note: "Contoh 411128-420 dapat dipahami sebagai contoh umum PPh Final UMKM Setor Sendiri, tetapi jangan dijadikan pilihan default untuk semua kasus. Jika ragu, konfirmasi kepada petugas.",
      },
      {
        id: "billing-step-5",
        title: "Buat kode billing",
        description:
          "Klik tombol Create Billing. Kode billing akan muncul di layar dan dapat terunduh otomatis dalam format PDF untuk siap dibayarkan.",
      },
      {
        id: "billing-step-6",
        title: "Informasikan masa aktif",
        description:
          "Sampaikan bahwa kode billing memiliki masa aktif selama 7 hari sejak dibuat.",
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
