import type { Metadata } from "next";

import { ServiceCard } from "@/components/layanan/service-card";
import { InfoBanner } from "@/components/shared/info-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SiteContainer } from "@/components/shared/site-container";
import { MAIN_DISCLAIMER } from "@/lib/constants";
import { getAllServices } from "@/modules/layanan/service";

export const metadata: Metadata = {
  title: "Layanan Mandiri",
  description:
    "Pilih panduan sesuai kebutuhan pelayanan yang sedang ditangani.",
};

export default function LayananPage() {
  const services = getAllServices();

  return (
    <SiteContainer className="py-10 sm:py-14">
      <div className="space-y-10">
        <PageHeader
          eyebrow="Panduan Layanan"
          title="Layanan Mandiri"
          description="Pilih panduan sesuai kebutuhan pelayanan yang sedang ditangani."
        />

        <InfoBanner>{MAIN_DISCLAIMER}</InfoBanner>

        <section aria-labelledby="services-grid-heading">
          <h2 id="services-grid-heading" className="sr-only">
            Daftar layanan mandiri
          </h2>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.id} className="h-full">
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SiteContainer>
  );
}
