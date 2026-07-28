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
 * The section index, numbered like a contents page. Each item reverses out
 * to solid ink on hover, which is how a printed index marks a selection.
 * The current section keeps a red numeral and a red rule beneath it.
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
        orientation === "row" ? "flex items-stretch" : "flex flex-col",
        className,
      )}
    >
      {mainNavigation.map((item, i) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative flex items-baseline gap-1.5 overflow-hidden transition-colors duration-200",
              orientation === "row"
                ? "px-2.5 py-2 xl:px-3"
                : "border-b border-rule px-1 py-3.5",
            )}
          >
            {/* Ink block wipes in from the bottom on hover. */}
            <span
              aria-hidden
              className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
            />

            <span
              className={cn(
                "relative font-[family-name:var(--font-mono)] text-[0.58rem] transition-colors duration-200 group-hover:text-accent",
                active ? "text-accent" : "text-ink-faint",
                orientation === "column" && "text-[0.7rem]",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <span
              className={cn(
                "relative whitespace-nowrap font-[family-name:var(--font-mono)] tracking-[0.16em] uppercase transition-colors duration-200 group-hover:text-paper",
                orientation === "row" ? "text-[0.66rem]" : "text-base",
                active ? "text-ink" : "text-ink-muted",
              )}
            >
              {item.title}
            </span>

            {/* Standing rule under the current section. */}
            <span
              aria-hidden
              className={cn(
                "absolute inset-x-2.5 bottom-0 h-[2px] bg-accent transition-transform duration-300",
                active ? "scale-x-100" : "scale-x-0",
                orientation === "column" && "inset-x-1",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
