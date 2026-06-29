import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { FaqAnswer } from "@/components/faq/faq-answer";
import { FAQ_CATEGORY_LABELS } from "@/modules/faq/constants";
import type { FaqItem } from "@/types";

type FaqListProps = {
  items: FaqItem[];
  limit?: number;
  showCategory?: boolean;
  emptyMessage?: string;
};

export function FaqList({
  items,
  limit,
  showCategory = false,
  emptyMessage = "Belum ada FAQ yang dapat ditampilkan.",
}: FaqListProps) {
  const visibleItems = limit ? items.slice(0, limit) : items;

  if (visibleItems.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full rounded-xl border border-primary/10 bg-card px-4 shadow-sm"
    >
      {visibleItems.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger className="gap-3 text-left text-base hover:no-underline">
            <span className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
              <span className="min-w-0 break-words">{item.question}</span>
              {showCategory ? (
                <Badge variant="secondary" className="w-fit">
                  {FAQ_CATEGORY_LABELS[item.category]}
                </Badge>
              ) : null}
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <FaqAnswer answer={item.answer} />
            {item.relatedServiceSlug ? (
              <Link
                href={`/layanan/${item.relatedServiceSlug}`}
                className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Buka panduan terkait
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
            ) : null}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
