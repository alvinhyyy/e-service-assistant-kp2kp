import { SearchXIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function EmptyState({
  title = "Data tidak ditemukan",
  description = "Coba ubah kata kunci atau filter yang digunakan.",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center",
        className,
      )}
    >
      <SearchXIcon
        aria-hidden="true"
        className="mb-3 size-8 text-muted-foreground"
      />
      <h2 className="text-lg font-medium text-foreground">{title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
