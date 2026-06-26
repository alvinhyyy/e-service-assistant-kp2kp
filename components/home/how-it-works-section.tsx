import { BookOpenIcon, ExternalLinkIcon, SearchIcon } from "lucide-react";

import { SectionTitle } from "@/components/shared/section-title";

const steps = [
  {
    number: "1",
    title: "Cari kebutuhan",
    description:
      "Gunakan pencarian atau menu layanan untuk menemukan topik yang sedang dibutuhkan.",
    icon: SearchIcon,
  },
  {
    number: "2",
    title: "Baca panduan",
    description:
      "Pelajari langkah, checklist, dan catatan penting sebelum membantu pelayanan.",
    icon: BookOpenIcon,
  },
  {
    number: "3",
    title: "Buka layanan resmi",
    description:
      "Lanjutkan proses di sistem Coretax DJP sesuai alur resmi yang berlaku.",
    icon: ExternalLinkIcon,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section aria-labelledby="how-it-works-heading">
      <div className="space-y-8">
        <SectionTitle
          id="how-it-works-heading"
          title="Cara Menggunakan Portal"
          description="Alur sederhana untuk membantu peserta PKL/Magang menemukan dan menggunakan panduan dengan cepat."
        />

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.number}
                className="rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {step.number}
                  </span>
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                </div>

                <h3 className="mb-2 text-lg font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
