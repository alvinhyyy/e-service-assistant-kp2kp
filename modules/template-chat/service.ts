import { chatTemplates } from "@/data/templates";
import {
  CHAT_TEMPLATE_CATEGORY_LABELS,
  CHAT_TEMPLATE_CATEGORY_ORDER,
} from "@/modules/template-chat/constants";
import type { ChatTemplate, ChatTemplateCategory } from "@/types";

type FilterChatTemplatesOptions = {
  query?: string;
  category?: ChatTemplateCategory | "ALL";
};

function normalizeSearchText(value: string): string {
  return value.trim().toLowerCase();
}

export function getAllChatTemplates(): ChatTemplate[] {
  return [...chatTemplates];
}

export function getActiveChatTemplates(): ChatTemplate[] {
  return chatTemplates.filter((template) => template.status === "ACTIVE");
}

export function getChatTemplateBySlug(
  slug: string,
): ChatTemplate | undefined {
  return chatTemplates.find((template) => template.slug === slug);
}

export function getChatTemplatesByCategory(
  category: ChatTemplateCategory,
): ChatTemplate[] {
  return chatTemplates.filter(
    (template) =>
      template.status === "ACTIVE" && template.category === category,
  );
}

export function chatTemplateMatchesQuery(
  template: ChatTemplate,
  query: string,
): boolean {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return true;
  }

  const searchableContent = [
    template.title,
    template.description,
    template.content,
    template.category,
    CHAT_TEMPLATE_CATEGORY_LABELS[template.category],
    ...template.keywords,
  ]
    .join(" ")
    .toLowerCase();

  return searchableContent.includes(normalizedQuery);
}

export function filterChatTemplates(
  templates: ChatTemplate[],
  options: FilterChatTemplatesOptions = {},
): ChatTemplate[] {
  const { query = "", category = "ALL" } = options;

  return templates.filter((template) => {
    const matchesCategory =
      category === "ALL" || template.category === category;
    const matchesQuery = chatTemplateMatchesQuery(template, query);

    return template.status === "ACTIVE" && matchesCategory && matchesQuery;
  });
}

export function searchChatTemplates(query: string): ChatTemplate[] {
  return filterChatTemplates(chatTemplates, { query });
}

export function getChatTemplatesByRelatedService(
  slug: string,
): ChatTemplate[] {
  return chatTemplates.filter(
    (template) =>
      template.status === "ACTIVE" && template.relatedServiceSlug === slug,
  );
}

export function getChatTemplateCategories(): ChatTemplateCategory[] {
  const activeCategories = new Set(
    getActiveChatTemplates().map((template) => template.category),
  );

  return CHAT_TEMPLATE_CATEGORY_ORDER.filter((category) =>
    activeCategories.has(category),
  );
}
