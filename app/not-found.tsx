import Link from "next/link";
import { HomeIcon, ListChecksIcon } from "lucide-react";

import { SiteContainer } from "@/components/shared/site-container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SiteContainer className="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl space-y-6 text-center">
        <p className="text-sm font-medium text-primary">Halaman Tidak Ditemukan</p>
        <div className="space-y-3">
          <h1>Halaman yang Anda cari tidak tersedia</h1>
          <p className="text-muted-foreground">
            Tautan mungkin berubah, salah ketik, atau panduan tersebut belum
            tersedia di portal ini.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="h-10">
            <Link href="/">
              <HomeIcon aria-hidden="true" className="size-4" />
              Kembali ke Beranda
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-10">
            <Link href="/layanan">
              <ListChecksIcon aria-hidden="true" className="size-4" />
              Lihat Layanan Mandiri
            </Link>
          </Button>
        </div>
      </div>
    </SiteContainer>
  );
}
