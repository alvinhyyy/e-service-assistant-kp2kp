"use client";

import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FAQ_CATEGORY_LABELS } from "@/modules/faq/constants";
import type { FaqCategory } from "@/types";

type FaqCategoryFilterValue = FaqCategory | "ALL";

type FaqCategoryFilterProps = {
  categories: FaqCategory[];
  value: FaqCategoryFilterValue;
  onValueChange: (value: FaqCategoryFilterValue) => void;
};

export function FaqCategoryFilter({
  categories,
  value,
  onValueChange,
}: FaqCategoryFilterProps) {
  const options: {
    value: FaqCategoryFilterValue;
    label: string;
  }[] = [
    { value: "ALL", label: "Semua" },
    ...categories.map((category) => ({
      value: category,
      label: FAQ_CATEGORY_LABELS[category],
    })),
  ];

  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter kategori FAQ">
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <Button
            key={option.value}
            type="button"
            variant={isActive ? "default" : "outline"}
            size="sm"
            aria-pressed={isActive}
            onClick={() => onValueChange(option.value)}
            className="max-w-full"
          >
            {isActive ? (
              <CheckIcon aria-hidden="true" className="size-3.5" />
            ) : null}
            <span className="truncate">{option.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
