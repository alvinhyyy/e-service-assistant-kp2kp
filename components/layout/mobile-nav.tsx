"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/data/site-config";

import { MainNavLinks } from "./main-nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Buka menu navigasi"
          >
            <MenuIcon />
          </Button>
        </SheetTrigger>

        <SheetContent side="right" className="w-full max-w-xs">
          <SheetHeader className="border-b border-border pb-4 text-left">
            <SheetTitle>E-Service Assistant</SheetTitle>
            <SheetDescription>{siteConfig.institution}</SheetDescription>
          </SheetHeader>

          <div className="px-2 py-4">
            <MainNavLinks
              variant="mobile"
              onNavigate={() => setOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
