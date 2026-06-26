import Link from "next/link";

import { SiteContainer } from "@/components/shared/site-container";
import { siteConfig } from "@/data/site-config";

import { MainNavLinks } from "./main-nav-links";
import { MobileNav } from "./mobile-nav";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <SiteContainer>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex min-w-0 flex-col rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="truncate text-sm font-semibold text-foreground sm:text-base">
              E-Service Assistant
            </span>
            <span className="truncate text-caption">{siteConfig.institution}</span>
          </Link>

          <div className="hidden md:block">
            <MainNavLinks variant="desktop" />
          </div>

          <MobileNav />
        </div>
      </SiteContainer>
    </header>
  );
}
