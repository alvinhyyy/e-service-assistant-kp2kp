export function WelcomeSection() {
  return (
    <section aria-labelledby="welcome-heading">
      <div className="grid gap-6 rounded-xl border border-primary/15 bg-card p-5 shadow-sm ring-1 ring-secondary/60 sm:p-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:items-start">
        <div className="space-y-3">
          <p className="text-sm font-medium text-primary">Selamat Datang</p>
          <h2
            id="welcome-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            E-Service Assistant KP2KP Banjarnegara
          </h2>
          <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>Selamat datang di E-Service Assistant KP2KP Banjarnegara.</p>
            <p>
              Website ini disusun sebagai panduan praktis bagi mahasiswa
              PKL/Magang dalam memberikan layanan kepada Wajib Pajak, khususnya
              terkait layanan digital seperti pendaftaran NPWP, aktivasi akun
              Coretax, dan pembuatan kode billing.
            </p>
            <p>
              Di dalam website ini tersedia berbagai panduan penanganan kendala
              yang sering ditemui, template balasan WhatsApp, serta informasi
              pendukung yang dapat membantu proses pelayanan menjadi lebih
              cepat, tepat, dan konsisten.
            </p>
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-secondary bg-secondary/70 p-4 text-sm leading-relaxed text-secondary-foreground">
          <p>
            Apabila permasalahan yang dihadapi belum tersedia pada website ini
            atau memerlukan kewenangan lebih lanjut, segera konsultasikan dengan
            pegawai yang bertugas sebelum memberikan informasi kepada Wajib
            Pajak.
          </p>
          <p>
            Semoga website ini dapat menjadi starter pack yang memudahkan proses
            belajar sekaligus membantu memberikan pelayanan terbaik kepada Wajib
            Pajak.
          </p>
        </div>
      </div>
    </section>
  );
}
