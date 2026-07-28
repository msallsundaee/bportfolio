"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

type MainNavProps = {
  className?: string;
  onNavigate?: () => void;
  orientation?: "row" | "column";
};

/**
 * Section index. Sparse and right-aligned, with the current section marked by
 * a short rule drawn out beside it rather than a filled tab or a pill. No
 * numbering, no boxes: the spacing carries the structure.
 */
export function MainNav({
  className,
  onNavigate,
  orientation = "row",
}: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Sections"
      className={cn(
        orientation === "row"
          ? "flex items-center gap-7 xl:gap-9"
          : "flex flex-col",
        className,
      )}
    >
      {mainNavigation.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative inline-flex items-center gap-3 whitespace-nowrap transition-colors duration-200",
              orientation === "row"
                ? "font-[family-name:var(--font-text)] text-[0.98rem]"
                : "border-b border-rule py-4 font-[family-name:var(--font-display)] text-2xl",
              active ? "text-accent" : "text-ink-muted hover:text-ink",
            )}
          >
            {item.title}

            {/* The rule that marks the current section, drawn out beside it. */}
            <span
              aria-hidden
              className={cn(
                "h-px origin-left bg-accent transition-all duration-300",
                orientation === "row"
                  ? active
                    ? "w-7"
                    : "w-0 group-hover:w-4 group-hover:bg-ink"
                  : active
                    ? "w-10"
                    : "w-0 group-hover:w-6 group-hover:bg-ink",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
