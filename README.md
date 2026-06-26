# E-Service Assistant KP2KP

E-Service Assistant KP2KP adalah portal bantuan digital dan starterpack layanan mandiri untuk peserta PKL/Magang di KP2KP Banjarnegara.

Portal ini membantu peserta PKL/Magang menemukan panduan awal, template komunikasi, FAQ, dan tautan konfigurasi layanan secara lebih cepat, tertib, dan konsisten. Portal ini bukan sistem resmi DJP dan bukan pengganti arahan petugas yang berwenang.

## Tujuan Portal

- Memudahkan peserta PKL/Magang menemukan panduan layanan.
- Menjaga pelayanan online tetap konsisten.
- Mempercepat akses menuju solusi umum.
- Membantu menentukan kapan kendala perlu diteruskan kepada petugas.

## Fitur Utama

- Beranda dengan hero, sambutan, pencarian cepat, layanan utama, cara menggunakan, FAQ populer, dan disclaimer.
- Halaman Layanan Mandiri dan detail dinamis untuk Pendaftaran NPWP, Aktivasi Akun Coretax, dan Pembuatan Kode Billing.
- Checklist lokal di browser untuk persiapan layanan.
- Template Chat WhatsApp dengan pencarian, filter kategori, deteksi placeholder, dan tombol salin.
- FAQ dengan pencarian, filter kategori, accordion, dan link layanan terkait.
- Global Search untuk layanan, FAQ, dan template chat.
- Fallback untuk link resmi dan video tutorial yang belum dikonfirmasi.
- Halaman 404 sederhana.

## Teknologi

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI
- Lucide React

## Struktur Folder Ringkas

```txt
app/                  Route Next.js App Router
components/           Komponen UI, layout, home, layanan, FAQ, search, template chat
data/                 Data statis layanan, FAQ, template, navigasi, link resmi, video
lib/                  Helper umum, constants, URL, tanggal, navigasi
modules/              Logic domain untuk layanan, FAQ, search, dan template chat
types/                TypeScript type bersama
public/               Aset publik
```

## Instalasi

```bash
npm install
```

## Menjalankan Development

```bash
npm run dev
```

Setelah server berjalan, buka alamat lokal yang ditampilkan terminal.

## Production Build

```bash
npm run build
npm start
```

## Daftar Route

- `/`
- `/layanan`
- `/layanan/pendaftaran-npwp`
- `/layanan/aktivasi-akun-coretax`
- `/layanan/pembuatan-kode-billing`
- `/template-chat`
- `/template-chat?q=email`
- `/faq`
- `/faq?q=email`
- `/search`
- `/search?q=billing`

## Cara Memperbarui Konten

Layanan:

- Edit `data/services.ts`.
- Pastikan `slug`, `href`, `keywords`, dan `relatedServiceSlug` pada data lain tetap valid.

FAQ:

- Edit `data/faqs.ts`.
- Gunakan kategori dari `modules/faq/constants.ts`.
- Jika FAQ terkait layanan, isi `relatedServiceSlug` dengan slug layanan yang tersedia.

Template chat:

- Edit `data/templates.ts`.
- Gunakan placeholder standar seperti `[Nama Wajib Pajak]`, `[Nama Petugas]`, `[Dokumen yang Kurang]`, `[Jenis Pembayaran]`, `[Masa Pajak]`, `[Nominal]`, `[Waktu Tunggu]`, dan `[Keterangan Tambahan]`.
- Jika template terkait layanan, isi `relatedServiceSlug` dengan slug layanan yang tersedia.

Official links:

- Edit `data/official-links.ts`.
- Gunakan `null` jika link resmi belum dikonfirmasi.
- Jangan mengarang URL resmi.

Tutorial videos:

- Edit `data/tutorial-videos.ts`.
- Gunakan `url: null` dan status `PENDING_CONFIRMATION` jika video belum dikonfirmasi.
- Jangan mengarang link video.

## Catatan Keamanan

Jangan memasukkan kata sandi, kode OTP, NIK, NPWP, atau data pribadi Wajib Pajak ke dalam portal ini. Checklist, pencarian, filter, dan tombol salin tidak dibuat untuk menyimpan data Wajib Pajak.

Portal ini merupakan panduan digital untuk peserta PKL/Magang dan bukan pengganti sistem resmi Coretax DJP atau arahan petugas yang berwenang.

## Git Readiness

Pastikan file rahasia, file environment, cache, build output, `.next`, `node_modules`, dan file log tidak masuk repository. Konfigurasi `.gitignore` sudah disiapkan untuk kebutuhan tersebut.

## Deployment Vercel

Project dapat di-import dari GitHub ke Vercel sebagai project Next.js. Data portal bersifat statis di source code dan tidak membutuhkan database, secret environment variable, atau kredensial khusus untuk build.
