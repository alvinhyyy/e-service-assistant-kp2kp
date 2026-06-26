import { faqs } from "@/data/faqs";
import { FAQ_CATEGORY_LABELS, FAQ_CATEGORY_ORDER } from "@/modules/faq/constants";
import type { FaqCategory, FaqItem } from "@/types";

type FilterFaqsOptions = {
  query?: string;
  category?: FaqCategory | "ALL";
};

function sortFaqs(items: FaqItem[]): FaqItem[] {
  return [...items].sort((firstFaq, secondFaq) => {
    const orderDifference = firstFaq.order - secondFaq.order;

    if (orderDifference !== 0) {
      return orderDifference;
    }

    return firstFaq.question.localeCompare(secondFaq.question);
  });
}

function normalizeSearchText(value: string): string {
  return value.trim().toLowerCase();
}

export function getAllFaqs(): FaqItem[] {
  return sortFaqs(faqs);
}

export function getActiveFaqs(): FaqItem[] {
  return sortFaqs(faqs.filter((faq) => faq.status === "ACTIVE"));
}

export function getFaqsByCategory(category: FaqCategory): FaqItem[] {
  return sortFaqs(
    faqs.filter((faq) => faq.status === "ACTIVE" && faq.category === category),
  );
}

export function faqMatchesQuery(faq: FaqItem, query: string): boolean {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return true;
  }

  const searchableContent = [
    faq.question,
    faq.answer,
    faq.category,
    FAQ_CATEGORY_LABELS[faq.category],
    ...faq.keywords,
  ]
    .join(" ")
    .toLowerCase();

  return searchableContent.includes(normalizedQuery);
}

export function filterFaqs(
  items: FaqItem[],
  options: FilterFaqsOptions = {},
): FaqItem[] {
  const { query = "", category = "ALL" } = options;

  return sortFaqs(
    items.filter((faq) => {
      const matchesCategory = category === "ALL" || faq.category === category;
      const matchesQuery = faqMatchesQuery(faq, query);

      return faq.status === "ACTIVE" && matchesCategory && matchesQuery;
    }),
  );
}

export function searchFaqs(query: string): FaqItem[] {
  return filterFaqs(faqs, { query });
}

export function getFaqCategories(): FaqCategory[] {
  const activeCategories = new Set(getActiveFaqs().map((faq) => faq.category));

  return FAQ_CATEGORY_ORDER.filter((category) =>
    activeCategories.has(category),
  );
}

export function getFaqsByRelatedService(slug: string): FaqItem[] {
  return sortFaqs(
    faqs.filter(
      (faq) => faq.status === "ACTIVE" && faq.relatedServiceSlug === slug,
    ),
  );
}

export function getPopularFaqs(limit: number): FaqItem[] {
  return getActiveFaqs().slice(0, limit);
}
