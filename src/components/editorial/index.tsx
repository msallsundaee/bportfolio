import { cn } from "@/lib/utils";
import { Caption, Meta } from "@/components/typography";

/**
 * Rules are the structural material of this design, not decoration.
 * `hair` separates items, `thick` opens a section, `double` closes a page.
 */
export function Rule({
  className,
  weight = "hair",
}: {
  className?: string;
  weight?: "hair" | "thick" | "double";
}) {
  if (weight === "double") {
    return (
      <div className={cn("w-full", className)} aria-hidden>
        <div className="h-px w-full bg-rule-strong" />
        <div className="mt-[3px] h-px w-full bg-rule-strong" />
      </div>
    );
  }

  return (
    <hr
      className={cn(
        "w-full border-0",
        weight === "thick" ? "h-[3px] bg-rule-strong" : "h-px bg-rule",
        className,
      )}
    />
  );
}

export function Section({
  children,
  className,
  id,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  "aria-label"?: string;
}) {
  return (
    <section id={id} aria-label={ariaLabel} className={cn("relative", className)}>
      {children}
    </section>
  );
}

export function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10", className)}
    >
      {children}
    </div>
  );
}

/**
 * A section slug: the thick rule plus a single word. Replaces the repeated
 * eyebrow-above-every-heading pattern with something that reads as printed
 * furniture rather than a label.
 */
export function Slug({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-[3px] w-8 shrink-0 bg-accent" aria-hidden />
      <Meta className="text-ink">{children}</Meta>
    </div>
  );
}

/** Byline strip: who, when, and how long to read. */
export function Byline({
  items,
  className,
}: {
  items: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label}>
          <Meta as="dt" className="block text-ink-faint">
            {item.label}
          </Meta>
          <dd className="mt-1.5 font-[family-name:var(--font-mono)] text-[0.8rem] leading-snug text-ink">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Pull quote set the way print does it: no card, no left bar, just a rule
 * above and below and a jump in size.
 */
export function PullQuote({
  children,
  attribution,
  className,
}: {
  children: React.ReactNode;
  attribution?: string;
  className?: string;
}) {
  return (
    <figure className={cn("py-2", className)}>
      <Rule weight="thick" />
      <blockquote className="py-6">
        <p className="display-tight text-[clamp(1.4rem,3vw,2.4rem)] text-ink">
          {children}
        </p>
      </blockquote>
      {attribution ? (
        <figcaption className="pb-4">
          <Meta>{attribution}</Meta>
        </figcaption>
      ) : null}
      <Rule />
    </figure>
  );
}

/** Figure with a printed caption sitting under a hairline. */
export function Figure({
  children,
  caption,
  index,
  className,
}: {
  children: React.ReactNode;
  caption?: string;
  index?: string;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col", className)}>
      {children}
      {caption ? (
        <>
          <div className="mt-2.5 h-px w-full bg-rule" aria-hidden />
          <Caption className="mt-2 flex gap-2">
            {index ? (
              <span className="shrink-0 text-accent">{index}</span>
            ) : null}
            <span>{caption}</span>
          </Caption>
        </>
      ) : null}
    </figure>
  );
}

/** Fixed paper grain. Mounted once in the shell. */
export function PressGrain() {
  return <div className="press-grain" aria-hidden />;
}
