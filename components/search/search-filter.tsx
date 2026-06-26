"use client";

import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  SEARCH_FILTER_LABELS,
  SEARCH_FILTER_ORDER,
} from "@/modules/search/constants";
import type { SearchFilterType, SearchResultType } from "@/types";

type SearchFilterProps = {
  activeFilter: SearchFilterType;
  counts: Record<SearchFilterType, number>;
  onFilterChange: (filter: SearchFilterType) => void;
};

export function SearchFilter({
  activeFilter,
  counts,
  onFilterChange,
}: SearchFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter tipe hasil">
      {SEARCH_FILTER_ORDER.map((filter) => {
        const isActive = filter === activeFilter;
        const count = counts[filter];

        return (
          <Button
            key={filter}
            type="button"
            variant={isActive ? "default" : "outline"}
            size="sm"
            aria-pressed={isActive}
            onClick={() => onFilterChange(filter)}
            className="max-w-full"
          >
            {isActive ? (
              <CheckIcon aria-hidden="true" className="size-3.5" />
            ) : null}
            <span className="truncate">
              {SEARCH_FILTER_LABELS[filter]} ({count})
            </span>
          </Button>
        );
      })}
    </div>
  );
}

export function createSearchFilterCounts(
  results: { type: SearchResultType }[],
): Record<SearchFilterType, number> {
  return {
    ALL: results.length,
    SERVICE: results.filter((result) => result.type === "SERVICE").length,
    FAQ: results.filter((result) => result.type === "FAQ").length,
    CHAT_TEMPLATE: results.filter((result) => result.type === "CHAT_TEMPLATE")
      .length,
  };
}
