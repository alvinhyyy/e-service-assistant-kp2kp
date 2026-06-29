import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { FaqList } from "@/components/faq/faq-list";
import { GeneralInfoSection } from "@/components/home/general-info-section";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { QuickMenuSection } from "@/components/home/quick-menu-section";
import { QuickSearchSection } from "@/components/home/quick-search-section";
import { WelcomeSection } from "@/components/home/welcome-section";
import { InfoBanner } from "@/components/shared/info-banner";
import { SectionTitle } from "@/components/shared/section-title";
import { SiteContainer } from "@/components/shared/site-container";
import { MAIN_DISCLAIMER } from "@/lib/constants";
import { getPopularFaqs } from "@/modules/faq/service";

export default function HomePage() {
  const popularFaqs = getPopularFaqs(4);

  return (
    <>
      <HeroSection />

      <SiteContainer className="flex flex-col gap-16 py-12 sm:gap-20 sm:py-16">
        <WelcomeSection />
        <GeneralInfoSection />
        <QuickSearchSection />
        <QuickMenuSection />
        <HowItWorksSection />

        <section aria-labelledby="faq-preview-heading">
          <div className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionTitle
                id="faq-preview-heading"
                title="Pertanyaan Umum"
                description="Jawaban singkat untuk hal-hal yang sering ditanyakan peserta PKL/Magang."
              />

              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:rounded-md focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Lihat semua FAQ
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <FaqList items={popularFaqs} />
          </div>
        </section>

        <InfoBanner>{MAIN_DISCLAIMER}</InfoBanner>
      </SiteContainer>
    </>
  );
}
