"use client";

import Link from "next/link";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { MainNav } from "@/components/navigation/main-nav";
import { Meta } from "@/components/typography";
import { contactInfo } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Masthead.
 *
 * Sticky, so the section index is always one glance away while reading a long
 * page. It stays transparent and unboxed at the very top of the page, the way
 * a magazine cover carries no chrome, and only takes on a paper background
 * and a hairline once the page has actually scrolled underneath it, which is
 * when a fixed bar earns its keep.
 *
 * Tracked with an IntersectionObserver on a zero-height sentinel rather than
 * a scroll listener, so this never runs on the scroll-event fast path.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} aria-hidden className="h-px w-full" />

      <header
        className={cn(
          "sticky top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-rule bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1440px] items-start justify-between gap-6 px-4 sm:px-6 lg:px-10 xl:pl-24",
            "transition-[padding] duration-300",
            scrolled ? "py-4" : "pt-7 pb-7",
          )}
        >
          <Link href="/" className="group shrink-0 leading-[1.15]" aria-label="Front page">
            <span className="block font-[family-name:var(--font-display)] text-[1.05rem] font-bold tracking-[0.02em] uppercase text-ink transition-colors group-hover:text-accent">
              Bea Clarise
            </span>
            <span className="block font-[family-name:var(--font-display)] text-[1.05rem] font-bold tracking-[0.02em] uppercase text-ink transition-colors group-hover:text-accent">
              Bacaling
            </span>
          </Link>

          <div className="hidden items-center gap-10 lg:flex">
            <MainNav />
            <span className="h-4 w-px bg-rule" aria-hidden />
            <Meta className="text-ink-faint">{siteConfig.issue}</Meta>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="section-index"
            aria-label={open ? "Close section index" : "Open section index"}
            className="-mt-1 flex size-10 shrink-0 items-center justify-center text-ink transition-colors hover:text-accent lg:hidden"
          >
            {open ? <XIcon size={22} /> : <ListIcon size={22} />}
          </button>
        </div>

        {/* Mobile index: a full ruled list, not a floating panel. */}
        {open ? (
          <div
            id="section-index"
            className="border-t border-rule bg-paper px-4 pb-8 sm:px-6 lg:hidden"
          >
            <MainNav orientation="column" onNavigate={() => setOpen(false)} />

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${contactInfo.email}`}
                className="smallcaps text-[0.82rem] text-ink underline-offset-4 hover:text-accent hover:underline"
              >
                Email
              </a>
              {contactInfo.linkedin ? (
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="smallcaps text-[0.82rem] text-ink underline-offset-4 hover:text-accent hover:underline"
                >
                  LinkedIn
                </a>
              ) : null}
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="smallcaps text-[0.82rem] text-ink underline-offset-4 hover:text-accent hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
