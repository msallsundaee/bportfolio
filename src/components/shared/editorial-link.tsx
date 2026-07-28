import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

type EditorialLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
  external?: boolean;
};

/**
 * Square-cornered, ruled links. Solid ink for primary, hairline box for
 * secondary, underlined mono for inline. No radius anywhere on this site.
 */
export function EditorialLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: EditorialLinkProps) {
  const Icon = external ? ArrowUpRightIcon : ArrowRightIcon;

  const base =
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap font-[family-name:var(--font-text)] uppercase transition-colors duration-200";

  const styles =
    variant === "primary"
      ? cn(
          base,
          "h-12 bg-ink px-6 text-[0.7rem] tracking-[0.16em] text-paper hover:bg-accent active:translate-y-px",
          className,
        )
      : variant === "secondary"
        ? cn(
            base,
            "h-12 border border-ink px-6 text-[0.7rem] tracking-[0.16em] text-ink hover:bg-ink hover:text-paper active:translate-y-px",
            className,
          )
        : cn(
            base,
            "border-b border-ink pb-0.5 text-[0.7rem] tracking-[0.16em] text-ink hover:border-accent hover:text-accent",
            className,
          );

  const content = (
    <>
      {children}
      <Icon
        size={13}
        weight="bold"
        aria-hidden
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {content}
    </Link>
  );
}
