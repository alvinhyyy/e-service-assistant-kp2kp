"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { TemplateCard } from "@/components/template-chat/template-card";
import { TemplateCategoryFilter } from "@/components/template-chat/template-category-filter";
import { TemplateSearch } from "@/components/template-chat/template-search";
import { CHAT_TEMPLATE_FALLBACK_TEXT } from "@/modules/template-chat/constants";
import { filterChatTemplates } from "@/modules/template-chat/service";
import { createQueryHref } from "@/lib/url";
import type { ChatTemplate, ChatTemplateCategory } from "@/types";

type TemplateFilterValue = ChatTemplateCategory | "ALL";

type TemplateListProps = {
  templates: ChatTemplate[];
  categories: ChatTemplateCategory[];
  initialQuery?: string;
};

export function TemplateList({
  templates,
  categories,
  initialQuery = "",
}: TemplateListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<TemplateFilterValue>("ALL");

  const filteredTemplates = useMemo(
    () => filterChatTemplates(templates, { query, category }),
    [templates, query, category],
  );

  function updateQueryUrl(nextQuery: string) {
    router.replace(createQueryHref(pathname, nextQuery), { scroll: false });
  }

  function handleClearQuery() {
    setQuery("");
    updateQueryUrl("");
  }

  return (
    <section aria-labelledby="template-list-heading" className="space-y-6">
      <div className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-1">
            <h2
              id="template-list-heading"
              className="text-xl font-semibold text-foreground"
            >
              Daftar Template
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Pilih kategori dan cari kata kunci untuk menemukan template yang
              sesuai.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <TemplateSearch
              value={query}
              onValueChange={setQuery}
              onSubmit={updateQueryUrl}
              onClear={handleClearQuery}
            />
          </div>
        </div>

        <TemplateCategoryFilter
          categories={categories}
          value={category}
          onValueChange={setCategory}
        />
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Menampilkan {filteredTemplates.length} dari {templates.length} template.
      </p>

      {filteredTemplates.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredTemplates.map((template) => (
            <li key={template.id} className="h-full">
              <TemplateCard template={template} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={CHAT_TEMPLATE_FALLBACK_TEXT.emptyTitle}
          description={CHAT_TEMPLATE_FALLBACK_TEXT.emptyDescription}
        />
      )}
    </section>
  );
}
