"use client";

import { ListIcon } from "@phosphor-icons/react";

import { MainNav, SiteMark } from "@/components/navigation/main-nav";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <SiteMark />

        <MainNav className="hidden lg:flex" />

        <Sheet>
          <SheetTrigger
            className={cn(buttonVariants({ variant: "outline", size: "icon" }), "lg:hidden")}
            aria-label="Open navigation menu"
          >
            <ListIcon />
          </SheetTrigger>
          <SheetContent side="right" className="bg-paper">
            <SheetHeader>
              <SheetTitle className="font-serif text-left text-xl">
                Contents
              </SheetTitle>
            </SheetHeader>
            <MainNav className="mt-8" />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
