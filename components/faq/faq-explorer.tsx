"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { FaqCategoryFilter } from "@/components/faq/faq-category-filter";
import { FaqList } from "@/components/faq/faq-list";
import { FaqSearch } from "@/components/faq/faq-search";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { FAQ_FALLBACK_TEXT } from "@/modules/faq/constants";
import { filterFaqs } from "@/modules/faq/service";
import { createQueryHref } from "@/lib/url";
import type { FaqCategory, FaqItem } from "@/types";

type FaqFilterValue = FaqCategory | "ALL";

type FaqExplorerProps = {
  items: FaqItem[];
  categories: FaqCategory[];
  initialQuery?: string;
};

export function FaqExplorer({
  items,
  categories,
  initialQuery = "",
}: FaqExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<FaqFilterValue>("ALL");

  const filteredItems = useMemo(
    () => filterFaqs(items, { query, category }),
    [items, query, category],
  );

  const resetFilters = () => {
    setQuery("");
    setCategory("ALL");
    updateQueryUrl("");
  };

  function updateQueryUrl(nextQuery: string) {
    router.replace(createQueryHref(pathname, nextQuery), { scroll: false });
  }

  function handleClearQuery() {
    setQuery("");
    updateQueryUrl("");
  }

  return (
    <section aria-labelledby="faq-explorer-heading" className="space-y-6">
      <div className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-1">
            <h2
              id="faq-explorer-heading"
              className="text-xl font-semibold text-foreground"
            >
              Daftar FAQ
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Cari pertanyaan atau pilih kategori sesuai kendala yang sedang
              ditangani.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <FaqSearch
              value={query}
              onValueChange={setQuery}
              onSubmit={updateQueryUrl}
              onClear={handleClearQuery}
            />
          </div>
        </div>

        <FaqCategoryFilter
          categories={categories}
          value={category}
          onValueChange={setCategory}
        />
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Menampilkan {filteredItems.length} dari {items.length} FAQ.
      </p>

      {filteredItems.length > 0 ? (
        <FaqList items={filteredItems} showCategory />
      ) : (
        <div className="space-y-4">
          <EmptyState
            title={FAQ_FALLBACK_TEXT.emptyTitle}
            description={FAQ_FALLBACK_TEXT.emptyDescription}
          />
          <div className="flex justify-center">
            <Button type="button" variant="outline" onClick={resetFilters}>
              {FAQ_FALLBACK_TEXT.resetSearch}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
