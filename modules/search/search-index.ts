import { faqs } from "@/data/faqs";
import { services } from "@/data/services";
import { chatTemplates } from "@/data/templates";
import { FAQ_CATEGORY_LABELS } from "@/modules/faq/constants";
import { CHAT_TEMPLATE_CATEGORY_LABELS } from "@/modules/template-chat/constants";
import { createQueryHref } from "@/lib/url";
import type { SearchResultItem } from "@/types";

export function buildSearchIndex(): SearchResultItem[] {
  const serviceItems: SearchResultItem[] = services
    .filter((service) => service.status === "AVAILABLE")
    .map((service) => ({
      id: `service-${service.id}`,
      type: "SERVICE",
      title: service.title,
      description: service.shortDescription,
      href: service.href,
      keywords: [...service.keywords],
      categoryLabel: "Layanan Mandiri",
      score: 0,
      sourceId: service.id,
    }));

  const faqItems: SearchResultItem[] = faqs
    .filter((faq) => faq.status === "ACTIVE")
    .map((faq) => ({
      id: `faq-${faq.id}`,
      type: "FAQ",
      title: faq.question,
      description: faq.answer,
      href: createQueryHref("/faq", faq.keywords[0] ?? faq.question),
      keywords: [...faq.keywords],
      categoryLabel: FAQ_CATEGORY_LABELS[faq.category],
      score: 0,
      sourceId: faq.id,
    }));

  const templateItems: SearchResultItem[] = chatTemplates
    .filter((template) => template.status === "ACTIVE")
    .map((template) => ({
      id: `chat-template-${template.id}`,
      type: "CHAT_TEMPLATE",
      title: template.title,
      description: template.description,
      href: createQueryHref(
        "/template-chat",
        template.keywords[0] ?? template.title,
      ),
      keywords: [...template.keywords],
      categoryLabel: CHAT_TEMPLATE_CATEGORY_LABELS[template.category],
      score: 0,
      sourceId: template.id,
    }));

  return [...serviceItems, ...faqItems, ...templateItems];
}
