import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CopyTemplateButton } from "@/components/template-chat/copy-template-button";
import {
  CHAT_TEMPLATE_CATEGORY_DESCRIPTIONS,
  CHAT_TEMPLATE_CATEGORY_LABELS,
  CHAT_TEMPLATE_FALLBACK_TEXT,
  CHAT_TEMPLATE_STATUS_LABELS,
} from "@/modules/template-chat/constants";
import { extractTemplatePlaceholders } from "@/modules/template-chat/placeholder";
import { cn } from "@/lib/utils";
import type { ChatTemplate } from "@/types";

type TemplateCardProps = {
  template: ChatTemplate;
  className?: string;
};

export function TemplateCard({ template, className }: TemplateCardProps) {
  const placeholders = extractTemplatePlaceholders(template.content);

  return (
    <Card
      tabIndex={0}
      className={cn(
        "h-full ring-primary/10 transition-shadow focus-visible:ring-3 focus-visible:ring-ring/50 hover:shadow-sm hover:ring-primary/20",
        className,
      )}
    >
      <CardHeader className="space-y-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Badge variant="secondary">
            {CHAT_TEMPLATE_CATEGORY_LABELS[template.category]}
          </Badge>
          {template.status === "DRAFT" ? (
            <Badge variant="outline">
              {CHAT_TEMPLATE_STATUS_LABELS[template.status]}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-2">
          <CardTitle className="break-words text-lg">
            {template.title}
          </CardTitle>
          <CardDescription className="leading-relaxed">
            {template.description}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5">
        <div className="rounded-lg border border-border bg-muted/35 p-4">
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">
            {template.content}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">
            {CHAT_TEMPLATE_FALLBACK_TEXT.placeholderTitle}
          </p>
          {placeholders.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {placeholders.map((placeholder) => (
                <li key={placeholder} className="min-w-0">
                  <Badge variant="outline" className="max-w-full break-words">
                    [{placeholder}]
                  </Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              {CHAT_TEMPLATE_FALLBACK_TEXT.noPlaceholder}
            </p>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {CHAT_TEMPLATE_CATEGORY_DESCRIPTIONS[template.category]}
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex flex-col items-stretch gap-3 border-t bg-muted/30 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {CHAT_TEMPLATE_FALLBACK_TEXT.copyHint}
        </p>
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
          {template.relatedServiceSlug ? (
            <Link
              href={`/layanan/${template.relatedServiceSlug}`}
              className="inline-flex items-center justify-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Buka panduan
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
          <CopyTemplateButton content={template.content} />
        </div>
      </CardFooter>
    </Card>
  );
}
