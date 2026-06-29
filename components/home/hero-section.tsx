import Link from "next/link";
import { ArrowRightIcon, BookOpenIcon, SparklesIcon } from "lucide-react";

import { SiteContainer } from "@/components/shared/site-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="border-b border-border bg-[linear-gradient(135deg,var(--accent)_0%,var(--background)_55%,var(--secondary)_100%)]">
      <SiteContainer className="py-12 sm:py-16">
        <div className="max-w-3xl space-y-6">
          <Badge
            variant="secondary"
            className="rounded-md border-primary/15 px-2.5 py-1 text-primary"
          >
            Portal Digital PKL/Magang
          </Badge>

          <div className="space-y-4">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Panduan Layanan Mandiri dalam Satu Tempat
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Portal bantuan digital untuk memudahkan peserta PKL/Magang dalam
              membantu pelayanan pendaftaran NPWP, aktivasi akun Coretax, dan
              pembuatan kode billing.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild className="h-10">
              <Link href="/layanan">
                Lihat Layanan
                <ArrowRightIcon aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10">
              <Link href="#cari-panduan">
                <BookOpenIcon aria-hidden="true" />
                Cari Panduan
              </Link>
            </Button>
          </div>

          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <SparklesIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-primary"
            />
            Mulai dari pencarian cepat atau pilih layanan utama di bawah.
          </p>
        </div>
      </SiteContainer>
    </section>
  );
}
