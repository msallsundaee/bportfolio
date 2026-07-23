import Link from "next/link";

import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type MainNavProps = {
  className?: string;
  onNavigate?: () => void;
};

export function MainNav({ className, onNavigate }: MainNavProps) {
  return (
    <nav className={cn("flex flex-col gap-6 sm:flex-row sm:gap-8", className)}>
      {mainNavigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted transition-colors hover:text-accent"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

export function SiteMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex flex-col gap-0.5 transition-colors hover:text-accent",
        className,
      )}
    >
      <span className="font-serif text-lg font-medium tracking-tight">
        {siteConfig.name}
      </span>
      <span className="font-mono text-[0.6rem] tracking-[0.25em] uppercase text-ink-muted group-hover:text-accent/70">
        Portfolio
      </span>
    </Link>
  );
}
