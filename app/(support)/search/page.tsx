import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchExplorer } from "@/components/search/search-explorer";
import { BreadcrumbNav } from "@/components/shared/breadcrumb-nav";
import { InfoBanner } from "@/components/shared/info-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SiteContainer } from "@/components/shared/site-container";
import { getFirstSearchParamValue } from "@/lib/url";

export const metadata: Metadata = {
  title: "Pencarian",
  description:
    "Cari layanan, FAQ, dan template chat pada E-Service Assistant KP2KP Banjarnegara.",
};

type SearchPageProps = {
  searchParams?: Promise<{
    q?: string | string[];
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const initialQuery = getFirstSearchParamValue(resolvedSearchParams.q);

  return (
    <SiteContainer className="py-10 sm:py-14">
      <BreadcrumbNav
        items={[{ label: "Beranda", href: "/" }, { label: "Pencarian" }]}
      />

      <div className="space-y-10">
        <PageHeader
          eyebrow="Pencarian Portal"
          title="Cari Panduan dan Bantuan"
          description="Cari layanan, FAQ, atau template chat menggunakan kata kunci sesuai kebutuhan pelayanan."
        />

        <Suspense>
          <SearchExplorer initialQuery={initialQuery} />
        </Suspense>

        <section
          aria-labelledby="search-tips-heading"
          className="rounded-xl border border-border bg-muted/30 p-5"
        >
          <h2
            id="search-tips-heading"
            className="text-lg font-medium text-foreground"
          >
            Tips Pencarian
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>Gunakan kata utama, misalnya &quot;billing&quot;.</li>
            <li>
              Gunakan nama kendala, misalnya &quot;email tidak masuk&quot;.
            </li>
            <li>
              Gunakan nama layanan, misalnya &quot;pendaftaran NPWP&quot;.
            </li>
            <li>
              Jika hasil belum sesuai, buka halaman FAQ atau Layanan Mandiri.
            </li>
          </ul>
        </section>

        <InfoBanner>
          Hasil pencarian bersifat panduan awal. Untuk keputusan, verifikasi
          data, atau penentuan kewajiban perpajakan, konsultasikan kepada
          petugas yang berwenang.
        </InfoBanner>
      </div>
    </SiteContainer>
  );
}
