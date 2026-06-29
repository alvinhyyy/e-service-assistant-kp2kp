import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ExternalLinkButton } from "@/components/shared/external-link-button";
import { InfoBanner } from "@/components/shared/info-banner";
import { ServiceChecklist } from "@/components/layanan/service-checklist";
import { ServiceCommonIssues } from "@/components/layanan/service-common-issues";
import { ServiceIcon } from "@/components/layanan/service-icon";
import { ServiceStepList } from "@/components/layanan/service-step-list";
import { ServiceVideo } from "@/components/layanan/service-video";
import { Separator } from "@/components/ui/separator";
import { SERVICE_FALLBACK_TEXT } from "@/modules/layanan/constants";
import {
  formatServiceUpdatedAt,
  getServiceStatusLabel,
  getServiceStatusVariant,
} from "@/modules/layanan/mapper";
import { createQueryHref } from "@/lib/url";
import type { ChatTemplate, FaqItem, ServiceItem } from "@/types";

type ServiceDetailProps = {
  service: ServiceItem;
  relatedFaqs?: FaqItem[];
  relatedTemplates?: ChatTemplate[];
};

export function ServiceDetail({
  service,
  relatedFaqs = [],
  relatedTemplates = [],
}: ServiceDetailProps) {
  const statusLabel = getServiceStatusLabel(service.status);
  const statusVariant = getServiceStatusVariant(service.status);
  const relatedFaqLinks = relatedFaqs.slice(0, 2);
  const relatedTemplateLinks = relatedTemplates.slice(0, 2);
  const additionalSections = service.additionalSections ?? [];

  return (
    <article className="space-y-10">
      <header className="space-y-4">
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ServiceIcon iconName={service.iconName} className="size-6" />
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={statusVariant}>{statusLabel}</Badge>
              {service.estimatedTime ? (
                <span className="text-sm text-muted-foreground">
                  Estimasi: {service.estimatedTime}
                </span>
              ) : null}
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {service.title}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
              {service.description}
            </p>

            <p className="text-caption">
              Pembaruan terakhir: {formatServiceUpdatedAt(service.updatedAt)}
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
        <div className="min-w-0 space-y-10">
          <ServiceStepList steps={service.steps} />

          {additionalSections.map((section) => (
            <section
              key={section.id}
              className="space-y-4"
              aria-labelledby={`${section.id}-heading`}
            >
              <div>
                <h2
                  id={`${section.id}-heading`}
                  className="text-lg font-medium text-foreground"
                >
                  {section.title}
                </h2>
                {section.description ? (
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {section.description}
                  </p>
                ) : null}
              </div>

              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-primary/10 bg-card p-4 text-sm leading-relaxed text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <ServiceCommonIssues issues={service.commonIssues} />

          <section className="space-y-4" aria-labelledby="related-faq-heading">
            <div>
              <h2
                id="related-faq-heading"
                className="text-lg font-medium text-foreground"
              >
                FAQ Terkait
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pertanyaan yang sering muncul untuk layanan ini.
              </p>
            </div>

            {relatedFaqLinks.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {relatedFaqLinks.map((faq) => (
                  <li key={faq.id}>
                    <Link
                      href={createQueryHref(
                        "/faq",
                        faq.keywords[0] ?? faq.question,
                      )}
                      className="flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-card p-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span>{faq.question}</span>
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Belum ada FAQ terkait untuk layanan ini.
              </p>
            )}
          </section>

          <section
            className="space-y-4"
            aria-labelledby="related-template-heading"
          >
            <div>
              <h2
                id="related-template-heading"
                className="text-lg font-medium text-foreground"
              >
                Template Chat Terkait
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Template pesan yang dapat disesuaikan sebelum dikirim.
              </p>
            </div>

            {relatedTemplateLinks.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {relatedTemplateLinks.map((template) => (
                  <li key={template.id}>
                    <Link
                      href={createQueryHref(
                        "/template-chat",
                        template.keywords[0] ?? template.title,
                      )}
                      className="flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-card p-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span>{template.title}</span>
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Belum ada template chat terkait untuk layanan ini.
              </p>
            )}
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <ServiceChecklist requirements={service.requirements} />
          </div>

          <Separator />

          <div className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-sm">
            <ServiceVideo videoUrl={service.videoUrl} title={service.title} />

            <div className="space-y-3">
              <h2 className="text-lg font-medium text-foreground">
                Sistem Resmi
              </h2>
              <ExternalLinkButton href={service.officialUrl} />
            </div>
          </div>
        </aside>
      </div>

      <InfoBanner>{SERVICE_FALLBACK_TEXT.disclaimer}</InfoBanner>

      <Link
        href="/layanan"
        className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ArrowLeftIcon aria-hidden="true" className="size-4" />
        Kembali ke daftar layanan
      </Link>
    </article>
  );
}
