import { cn } from "@/lib/utils";

type TypographyProps = {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
};

export function Display({
  children,
  className,
  as: Tag = "h1",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-serif text-5xl leading-[0.95] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Heading({
  children,
  className,
  as: Tag = "h2",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-serif text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl md:text-5xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Subheading({
  children,
  className,
  as: Tag = "h3",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-serif text-xl leading-snug font-medium tracking-tight sm:text-2xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Lead({ children, className, as: Tag = "p" }: TypographyProps) {
  return (
    <Tag
      className={cn(
        "text-lg leading-relaxed text-ink-muted sm:text-xl sm:leading-relaxed",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Body({ children, className, as: Tag = "p" }: TypographyProps) {
  return (
    <Tag className={cn("text-base leading-[1.75] text-ink/90", className)}>
      {children}
    </Tag>
  );
}

export function Overline({
  children,
  className,
  as: Tag = "span",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-mono text-[0.65rem] tracking-[0.25em] uppercase text-accent-muted",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Caption({
  children,
  className,
  as: Tag = "figcaption",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-mono text-[0.65rem] leading-relaxed tracking-wide text-ink-muted",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Label({
  children,
  className,
  as: Tag = "span",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-mono text-xs tracking-[0.15em] uppercase text-ink-muted",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
