"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { SearchBar } from "@/components/search/search-bar";
import { createSearchFilterCounts } from "@/components/search/search-filter";
import { SearchResultList } from "@/components/search/search-result-list";
import { Button } from "@/components/ui/button";
import { POPULAR_SEARCH_KEYWORDS } from "@/modules/search/constants";
import {
  filterSearchResults,
  getSearchSuggestions,
  searchAllContent,
} from "@/modules/search/service";
import type { SearchFilterType } from "@/types";

type SearchExplorerProps = {
  initialQuery: string;
};

export function SearchExplorer({ initialQuery }: SearchExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<SearchFilterType>("ALL");

  const allResults = useMemo(
    () => searchAllContent(submittedQuery),
    [submittedQuery],
  );
  const filteredResults = useMemo(
    () => filterSearchResults(allResults, activeFilter),
    [allResults, activeFilter],
  );
  const counts = useMemo(
    () => createSearchFilterCounts(allResults),
    [allResults],
  );
  const suggestions = useMemo(
    () =>
      submittedQuery && allResults.length === 0
        ? getSearchSuggestions(submittedQuery)
        : [],
    [submittedQuery, allResults.length],
  );

  function updateUrl(nextQuery: string) {
    const params = new URLSearchParams(searchParams.toString());
    const trimmedQuery = nextQuery.trim();

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    } else {
      params.delete("q");
    }

    const nextUrl = params.toString()
      ? `/search?${params.toString()}`
      : "/search";
    router.push(nextUrl);
  }

  function handleSubmit(nextQuery: string) {
    setSubmittedQuery(nextQuery);
    setActiveFilter("ALL");
    updateUrl(nextQuery);
  }

  function handleReset() {
    setQuery("");
    setSubmittedQuery("");
    setActiveFilter("ALL");
    router.push("/search");
  }

  function handleSuggestionClick(suggestion: string) {
    setQuery(suggestion);
    handleSubmit(suggestion);
  }

  const hasQuery = submittedQuery.trim().length > 0;

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <SearchBar
          id="global-search-query"
          value={query}
          onValueChange={setQuery}
          onSubmit={handleSubmit}
          placeholder="Cari layanan, FAQ, atau template chat..."
        />
      </div>

      {!hasQuery ? (
        <section
          aria-labelledby="search-start-heading"
          className="rounded-xl border border-dashed border-border bg-muted/30 p-6"
        >
          <h2
            id="search-start-heading"
            className="text-xl font-semibold text-foreground"
          >
            Mulai pencarian
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Ketik kata kunci seperti NPWP, aktivasi, billing, email, atau lupa
            password.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {POPULAR_SEARCH_KEYWORDS.map((keyword) => (
              <Button
                key={keyword}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick(keyword)}
              >
                {keyword}
              </Button>
            ))}
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {suggestions.length > 0 ? (
            <section
              aria-label="Saran kata kunci"
              className="rounded-xl border border-border bg-secondary/40 p-4"
            >
              <p className="text-sm font-medium text-foreground">
                Mungkin maksud Anda:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <Button
                    key={suggestion}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </section>
          ) : null}

          <SearchResultList
            results={filteredResults}
            query={submittedQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            resultCount={filteredResults.length}
            counts={counts}
          />

          <div className="flex">
            <Button type="button" variant="ghost" onClick={handleReset}>
              Reset pencarian
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
