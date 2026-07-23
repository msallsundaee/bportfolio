import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EditorialLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
  external?: boolean;
};

export function EditorialLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: EditorialLinkProps) {
  if (variant === "text") {
    const linkClass = cn(
      "group inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] uppercase text-ink transition-colors hover:text-accent",
      className,
    );

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {children}
          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      );
    }

    return (
      <Link href={href} className={linkClass}>
        {children}
        <span
          aria-hidden
          className="transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </Link>
    );
  }

  const styles = cn(
    buttonVariants({
      variant: variant === "primary" ? "default" : "outline",
      size: "lg",
    }),
    "font-mono tracking-[0.12em] uppercase",
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}
