"use client";

import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CHAT_TEMPLATE_CATEGORY_LABELS } from "@/modules/template-chat/constants";
import type { ChatTemplateCategory } from "@/types";

type TemplateCategoryFilterValue = ChatTemplateCategory | "ALL";

type TemplateCategoryFilterProps = {
  categories: ChatTemplateCategory[];
  value: TemplateCategoryFilterValue;
  onValueChange: (value: TemplateCategoryFilterValue) => void;
};

export function TemplateCategoryFilter({
  categories,
  value,
  onValueChange,
}: TemplateCategoryFilterProps) {
  const options: {
    value: TemplateCategoryFilterValue;
    label: string;
  }[] = [
    { value: "ALL", label: "Semua" },
    ...categories.map((category) => ({
      value: category,
      label: CHAT_TEMPLATE_CATEGORY_LABELS[category],
    })),
  ];

  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter kategori template">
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
