import { cn } from "@/lib/utils";

type Tag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "div"
  | "figcaption"
  | "dt"
  | "dd";

type TypographyProps = {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
};

/**
 * Nameplate scale. Only ever one of these per page, and it is meant to be
 * uncomfortably large: the size gap between this and Caption is the point.
 */
export function Nameplate({
  children,
  className,
  as: Tag = "h1",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "display-tight text-[clamp(3.2rem,13vw,11rem)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Section and story headlines. */
export function Headline({
  children,
  className,
  as: Tag = "h2",
}: TypographyProps) {
  return (
    <Tag
      className={cn("display-tight text-[clamp(2rem,5.5vw,4.5rem)]", className)}
    >
      {children}
    </Tag>
  );
}

/** Sub-headlines inside a story. */
export function Subhead({
  children,
  className,
  as: Tag = "h3",
}: TypographyProps) {
  return (
    <Tag
      className={cn("display-tight text-[clamp(1.25rem,2.4vw,1.9rem)]", className)}
    >
      {children}
    </Tag>
  );
}

/**
 * The standfirst that sits under a headline. Serif, larger than body, and the
 * only place italic is used at size.
 */
export function Deck({ children, className, as: Tag = "p" }: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-text)] text-lg leading-[1.5] text-ink-muted text-pretty sm:text-xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Running text. */
export function Body({ children, className, as: Tag = "p" }: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-text)] text-[1.0625rem] leading-[1.62] text-ink text-pretty",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * Metadata voice: folios, slugs, bylines, captions, stack chips. Mono, small,
 * wide-tracked. Deliberately tiny to maximise contrast against Nameplate.
 */
export function Meta({ children, className, as: Tag = "span" }: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-mono)] text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Figure captions. Sentence case, not uppercase, so they read as prose. */
export function Caption({
  children,
  className,
  as: Tag = "figcaption",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-mono)] text-[0.68rem] leading-[1.5] text-ink-faint",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
