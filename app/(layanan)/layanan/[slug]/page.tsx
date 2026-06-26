import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceCard } from "@/components/layanan/service-card";
import { ServiceDetail } from "@/components/layanan/service-detail";
import { BreadcrumbNav } from "@/components/shared/breadcrumb-nav";
import { SectionTitle } from "@/components/shared/section-title";
import { SiteContainer } from "@/components/shared/site-container";
import { services } from "@/data/services";
import {
  getRelatedServices,
  getServiceBySlug,
} from "@/modules/layanan/service";
import { getFaqsByRelatedService } from "@/modules/faq/service";
import { getChatTemplatesByRelatedService } from "@/modules/template-chat/service";

type LayananDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: LayananDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Layanan Tidak Ditemukan",
    };
  }

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function LayananDetailPage({
  params,
}: LayananDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(slug);
  const relatedFaqs = getFaqsByRelatedService(slug);
  const relatedTemplates = getChatTemplatesByRelatedService(slug);

  return (
    <SiteContainer className="py-10 sm:py-14">
      <BreadcrumbNav
        items={[
          { label: "Beranda", href: "/" },
          { label: "Layanan Mandiri", href: "/layanan" },
          { label: service.title },
        ]}
      />

      <ServiceDetail
        service={service}
        relatedFaqs={relatedFaqs}
        relatedTemplates={relatedTemplates}
      />

      {relatedServices.length > 0 ? (
        <section
          aria-labelledby="related-services-heading"
          className="mt-16 space-y-8 border-t border-border pt-12"
        >
          <SectionTitle
            id="related-services-heading"
            title="Layanan Lainnya"
            description="Panduan lain yang mungkin juga dibutuhkan."
          />

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedServices.map((relatedService) => (
              <li key={relatedService.id} className="h-full">
                <ServiceCard service={relatedService} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </SiteContainer>
  );
}
