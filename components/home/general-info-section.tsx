import { CalendarDaysIcon, Clock3Icon, ShirtIcon } from "lucide-react";

const dressCode = [
  { day: "Senin", outfit: "Kemeja putih, celana/rok, bersepatu" },
  { day: "Selasa", outfit: "Kemeja berwarna cerah, celana/rok, bersepatu" },
  { day: "Rabu", outfit: "Kemeja navy, celana/rok, bersepatu" },
  { day: "Kamis", outfit: "Kemeja bebas, celana/rok, bersepatu" },
  { day: "Jumat", outfit: "Batik, celana/rok, bersepatu" },
] as const;

export function GeneralInfoSection() {
  return (
    <section aria-labelledby="general-info-heading">
      <div className="space-y-5 rounded-xl border border-border bg-accent/45 p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-medium text-primary">
              <CalendarDaysIcon aria-hidden="true" className="size-4" />
              Informasi Peserta
            </p>
            <h2
              id="general-info-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Informasi Umum PKL/Magang
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-primary/15 bg-card px-3 py-2 text-sm font-medium text-foreground">
            <Clock3Icon aria-hidden="true" className="size-4 text-primary" />
            Jam Kerja: 08.00 - 16.00
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {dressCode.map((item) => (
            <div
              key={item.day}
              className="rounded-lg border border-primary/10 bg-card p-4"
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <ShirtIcon aria-hidden="true" className="size-4 text-primary" />
                {item.day}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.outfit}
              </p>
            </div>
          ))}
        </div>

        <p className="rounded-lg border border-secondary bg-secondary/70 px-4 py-3 text-sm leading-relaxed text-secondary-foreground">
          Mahasiswa/siswa PKL/Magang dapat menggunakan seragam sekolah maupun
          pakaian bebas yang sopan dan rapi. Penggunaan pakaian dapat
          disesuaikan dengan ketentuan dari sekolah atau perguruan tinggi
          masing-masing.
        </p>
      </div>
    </section>
  );
}
