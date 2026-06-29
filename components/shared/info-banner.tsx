import { AlertTriangleIcon, InfoIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type InfoBannerProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  variant?: "info" | "warning";
  className?: string;
};

export function InfoBanner({
  children,
  title,
  description,
  variant = "info",
  className,
}: InfoBannerProps) {
  const Icon = variant === "warning" ? AlertTriangleIcon : InfoIcon;

  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-xl border p-4 sm:p-5",
        variant === "warning"
          ? "border-amber-200 bg-amber-50 text-amber-950"
          : "border-primary/15 bg-secondary/70",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "mt-0.5 size-5 shrink-0",
          variant === "warning" ? "text-amber-700" : "text-primary",
        )}
      />
      <div className="space-y-1">
        {title ? (
          <p
            className={cn(
              "text-sm font-medium",
              variant === "warning" ? "text-amber-950" : "text-foreground",
            )}
          >
            {title}
          </p>
        ) : null}
        {description ? (
          <p
            className={cn(
              "text-sm leading-relaxed",
              variant === "warning"
                ? "text-amber-900"
                : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
        <p
          className={cn(
            "text-sm leading-relaxed",
            variant === "warning" ? "text-amber-900" : "text-muted-foreground",
          )}
        >
          {children}
        </p>
      </div>
    </div>
  );
}
