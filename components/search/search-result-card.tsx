import Link from "next/link";
import {
  ArrowRightIcon,
  CircleHelpIcon,
  FileTextIcon,
  MessageSquareTextIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SEARCH_RESULT_TYPE_LABELS } from "@/modules/search/constants";
import { cn } from "@/lib/utils";
import type { SearchResultItem, SearchResultType } from "@/types";

type SearchResultCardProps = {
  result: SearchResultItem;
  className?: string;
};

const SEARCH_RESULT_ICONS: Record<SearchResultType, typeof FileTextIcon> = {
  SERVICE: FileTextIcon,
  FAQ: CircleHelpIcon,
  CHAT_TEMPLATE: MessageSquareTextIcon,
};

export function SearchResultCard({ result, className }: SearchResultCardProps) {
  const Icon = SEARCH_RESULT_ICONS[result.type];

  return (
    <article
      className={cn(
        "rounded-xl border border-primary/10 bg-card p-4 transition-shadow hover:shadow-sm hover:ring-1 hover:ring-primary/20",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Badge variant="secondary" className="max-w-full">
              {SEARCH_RESULT_TYPE_LABELS[result.type]}
            </Badge>
            {result.categoryLabel ? (
              <Badge variant="outline" className="max-w-full break-words">
                {result.categoryLabel}
              </Badge>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <h2 className="break-words text-lg font-medium leading-snug text-foreground">
              {result.title}
            </h2>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {result.description}
            </p>
          </div>

          {result.matchedFields && result.matchedFields.length > 0 ? (
            <p className="text-xs text-muted-foreground">
              Cocok pada: {result.matchedFields.join(", ")}
            </p>
          ) : null}

          <Link
            href={result.href}
            className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
            aria-label={`Buka hasil pencarian: ${result.title}`}
          >
            Buka hasil
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
