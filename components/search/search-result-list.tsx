import Link from "next/link";

import { SearchFilter } from "@/components/search/search-filter";
import { SearchResultCard } from "@/components/search/search-result-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { SEARCH_EMPTY_STATE } from "@/modules/search/constants";
import type { SearchFilterType, SearchResultItem } from "@/types";

type SearchResultListProps = {
  results: SearchResultItem[];
  query: string;
  activeFilter: SearchFilterType;
  onFilterChange?: (filter: SearchFilterType) => void;
  resultCount: number;
  counts: Record<SearchFilterType, number>;
};

export function SearchResultList({
  results,
  query,
  activeFilter,
  onFilterChange,
  resultCount,
  counts,
}: SearchResultListProps) {
  return (
    <section aria-labelledby="search-results-heading" className="space-y-5">
      <div className="space-y-4">
        <div className="space-y-1">
          <h2
            id="search-results-heading"
            className="text-xl font-semibold text-foreground"
          >
            Hasil Pencarian
          </h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {query
              ? `Menampilkan ${resultCount} hasil untuk "${query}".`
              : "Masukkan kata kunci untuk mulai mencari."}
          </p>
        </div>

        {onFilterChange ? (
          <SearchFilter
            activeFilter={activeFilter}
            counts={counts}
            onFilterChange={onFilterChange}
          />
        ) : null}
      </div>

      {results.length > 0 ? (
        <ul className="space-y-3">
          {results.map((result) => (
            <li key={result.id}>
              <SearchResultCard result={result} />
            </li>
          ))}
        </ul>
      ) : query ? (
        <div className="space-y-5">
          <EmptyState
            title={SEARCH_EMPTY_STATE.title}
            description={SEARCH_EMPTY_STATE.description}
          />
          <div className="rounded-xl border border-border bg-muted/30 p-5">
            <h3 className="text-base font-medium text-foreground">
              Saran pencarian
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              <li>Periksa ejaan.</li>
              <li>Gunakan kata yang lebih singkat.</li>
              <li>Coba NPWP, aktivasi, billing, email, atau password.</li>
              <li>Buka daftar layanan secara langsung.</li>
              <li>Buka FAQ.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild variant="outline">
                <Link href="/layanan">Lihat Layanan</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/faq">Buka FAQ</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
