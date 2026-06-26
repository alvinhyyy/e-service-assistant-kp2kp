import { CheckCircle2Icon } from "lucide-react";

const welcomeGoals = [
  "Memudahkan peserta PKL/Magang menemukan panduan.",
  "Menjaga pelayanan online tetap konsisten.",
  "Mempercepat akses menuju layanan dan solusi umum.",
  "Membantu menentukan kapan kendala perlu diteruskan kepada petugas.",
] as const;

export function WelcomeSection() {
  return (
    <section aria-labelledby="welcome-heading">
      <div className="grid gap-6 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:items-start">
        <div className="space-y-3">
          <p className="text-sm font-medium text-primary">Selamat Datang</p>
          <h2
            id="welcome-heading"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            E-Service Assistant KP2KP Banjarnegara
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Selamat datang di E-Service Assistant KP2KP Banjarnegara. Portal
            ini disusun sebagai panduan awal bagi peserta PKL/Magang dalam
            membantu pelayanan digital kepada Wajib Pajak secara lebih cepat,
            tertib, dan konsisten. Gunakan setiap panduan sebagai referensi
            kerja, serta tetap lakukan konfirmasi kepada petugas yang berwenang
            apabila terdapat kondisi yang belum tercakup.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {welcomeGoals.map((goal) => (
            <li key={goal} className="flex gap-3 text-sm text-muted-foreground">
              <CheckCircle2Icon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              <span className="min-w-0 leading-relaxed">{goal}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
