import type { Metadata } from "next";
import { CircleHelpIcon } from "lucide-react";

import { FaqExplorer } from "@/components/faq/faq-explorer";
import { BreadcrumbNav } from "@/components/shared/breadcrumb-nav";
import { InfoBanner } from "@/components/shared/info-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SiteContainer } from "@/components/shared/site-container";
import { MAIN_DISCLAIMER } from "@/lib/constants";
import { getActiveFaqs, getFaqCategories } from "@/modules/faq/service";
import { getFirstSearchParamValue } from "@/lib/url";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pusat pertanyaan dan jawaban untuk membantu peserta PKL/Magang menggunakan layanan mandiri KP2KP Banjarnegara.",
};

type FaqPageProps = {
  searchParams?: Promise<{
    q?: string | string[];
  }>;
};

export default async function FaqPage({ searchParams }: FaqPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const initialQuery = getFirstSearchParamValue(resolvedSearchParams.q);
  const faqs = getActiveFaqs();
  const categories = getFaqCategories();

  return (
    <SiteContainer className="py-10 sm:py-14">
      <BreadcrumbNav items={[{ label: "Beranda", href: "/" }, { label: "FAQ" }]} />

      <div className="space-y-10">
        <PageHeader
          eyebrow="Pusat Bantuan"
          title="Pertanyaan yang Sering Diajukan"
          description="Temukan jawaban awal untuk pertanyaan umum seputar pendaftaran NPWP, aktivasi akun Coretax, kode billing, dan pelayanan digital."
        />

        <InfoBanner
          title="Panduan awal pelayanan"
          description={MAIN_DISCLAIMER}
          variant="warning"
        >
          Jika pertanyaan membutuhkan keputusan, verifikasi data, atau penentuan
          kewajiban perpajakan, konsultasikan kepada petugas yang berwenang.
        </InfoBanner>

        <FaqExplorer
          items={faqs}
          categories={categories}
          initialQuery={initialQuery}
        />

        <section
          aria-labelledby="faq-escalation-heading"
          className="rounded-xl border border-border bg-muted/30 p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CircleHelpIcon aria-hidden="true" className="size-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="faq-escalation-heading"
                className="text-lg font-medium text-foreground"
              >
                Kapan Harus Bertanya kepada Petugas?
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>Ketika data Wajib Pajak tidak sesuai.</li>
                <li>Ketika dokumen atau persyaratan belum jelas.</li>
                <li>
                  Ketika jenis pembayaran atau nominal belum dikonfirmasi.
                </li>
                <li>
                  Ketika sistem menampilkan kendala yang tidak tercantum di
                  panduan.
                </li>
                <li>
                  Ketika Wajib Pajak meminta penjelasan perpajakan yang cukup
                  kompleks.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </SiteContainer>
  );
}
