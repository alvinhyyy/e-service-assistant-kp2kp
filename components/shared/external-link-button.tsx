import { ExternalLinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SERVICE_FALLBACK_TEXT } from "@/modules/layanan/constants";
import { cn } from "@/lib/utils";

type ExternalLinkButtonProps = {
  href: string | null;
  label?: string;
  className?: string;
};

export function ExternalLinkButton({
  href,
  label = "Buka Layanan Resmi",
  className,
}: ExternalLinkButtonProps) {
  if (!href) {
    return (
      <p
        className={cn(
          "rounded-lg border border-dashed border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground",
          className,
        )}
      >
        {SERVICE_FALLBACK_TEXT.officialUrlUnavailable}
      </p>
    );
  }

  return (
    <Button asChild className={cn("w-full", className)}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <ExternalLinkIcon aria-hidden="true" className="size-4" />
      </a>
    </Button>
  );
}
