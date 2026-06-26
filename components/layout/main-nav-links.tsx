"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNavigation } from "@/data/navigation";
import { isNavigationItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type MainNavLinksProps = {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

const linkBaseClassName =
  "rounded-md px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export function MainNavLinks({ variant, onNavigate }: MainNavLinksProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className={cn(
        variant === "desktop"
          ? "flex items-center gap-1"
          : "flex flex-col gap-1",
      )}
    >
      {mainNavigation.map((item) => {
        const isActive = isNavigationItemActive(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              linkBaseClassName,
              isActive
                ? "bg-accent font-semibold text-accent-foreground"
                : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
