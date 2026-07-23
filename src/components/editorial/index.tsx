import { cn } from "@/lib/utils";

export function Rule({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-rule", className)} />;
}

export function Ornament({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block font-serif text-accent/60 select-none",
        className,
      )}
    >
      ◆
    </span>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative", className)}>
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
      className={cn(
        "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </div>
  );
}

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
    <blockquote
      className={cn(
        "border-l-2 border-accent pl-6 font-serif text-2xl leading-snug font-medium italic sm:text-3xl",
        className,
      )}
    >
      <p>{children}</p>
      {attribution ? (
        <footer className="mt-4 font-mono text-[0.65rem] not-italic tracking-[0.2em] uppercase text-ink-muted">
          — {attribution}
        </footer>
      ) : null}
    </blockquote>
  );
}

export function Figure({
  children,
  caption,
  className,
}: {
  children: React.ReactNode;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("space-y-3", className)}>
      {children}
      {caption ? (
        <figcaption className="font-mono text-[0.65rem] leading-relaxed tracking-wide text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function IssueMark({
  issue,
  edition,
  className,
}: {
  issue: string;
  edition: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted",
        className,
      )}
    >
      <span>{issue}</span>
      <span>{edition}</span>
    </div>
  );
}
