import type { Metadata } from "next";

import { TemplateList } from "@/components/template-chat/template-list";
import { BreadcrumbNav } from "@/components/shared/breadcrumb-nav";
import { InfoBanner } from "@/components/shared/info-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SiteContainer } from "@/components/shared/site-container";
import { DATA_PRIVACY_DISCLAIMER, MAIN_DISCLAIMER } from "@/lib/constants";
import {
  getActiveChatTemplates,
  getChatTemplateCategories,
} from "@/modules/template-chat/service";
import { getFirstSearchParamValue } from "@/lib/url";

export const metadata: Metadata = {
  title: "Template Chat WhatsApp",
  description:
    "Kumpulan template pesan untuk membantu pelayanan online peserta PKL/Magang KP2KP Banjarnegara.",
};

type TemplateChatPageProps = {
  searchParams?: Promise<{
    q?: string | string[];
  }>;
};

export default async function TemplateChatPage({
  searchParams,
}: TemplateChatPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const initialQuery = getFirstSearchParamValue(resolvedSearchParams.q);
  const templates = getActiveChatTemplates();
  const categories = getChatTemplateCategories();

  return (
    <SiteContainer className="py-10 sm:py-14">
      <BreadcrumbNav
        items={[{ label: "Beranda", href: "/" }, { label: "Template Chat" }]}
      />

      <div className="space-y-10">
        <PageHeader
          eyebrow="Bantuan Pelayanan Online"
          title="Template Chat WhatsApp"
          description="Gunakan template pesan untuk membantu pelayanan online secara cepat, konsisten, dan sopan."
        />

        <div className="space-y-4">
          <InfoBanner
            title="Gunakan sebagai referensi"
            description={MAIN_DISCLAIMER}
          >
            Periksa kembali setiap kalimat agar sesuai dengan layanan yang
            sedang ditangani.
          </InfoBanner>

          <InfoBanner
            title="Jaga data pribadi"
            variant="warning"
            description={DATA_PRIVACY_DISCLAIMER}
          >
            Portal ini tidak mengirim pesan ke WhatsApp dan tidak menyimpan isi
            clipboard.
          </InfoBanner>
        </div>

        <TemplateList
          templates={templates}
          categories={categories}
          initialQuery={initialQuery}
        />

        <section
          aria-labelledby="template-usage-notes-heading"
          className="rounded-xl border border-border bg-muted/30 p-5"
        >
          <h2
            id="template-usage-notes-heading"
            className="text-lg font-medium text-foreground"
          >
            Catatan Penggunaan
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>Periksa kembali isi pesan.</li>
            <li>Ganti seluruh placeholder.</li>
            <li>Jangan meminta kata sandi atau kode OTP.</li>
            <li>Konfirmasi informasi penting kepada petugas.</li>
            <li>Gunakan bahasa yang sopan dan jelas.</li>
          </ul>
        </section>
      </div>
    </SiteContainer>
  );
}
