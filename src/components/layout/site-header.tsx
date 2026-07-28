"use client";

import Link from "next/link";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useState } from "react";

import { MainNav } from "@/components/navigation/main-nav";
import { Meta } from "@/components/typography";
import { contactInfo } from "@/data/contact";
import { siteConfig } from "@/data/site";

/**
 * Running head.
 *
 * A broadsheet does not put a logo in a rounded box. The publication name is
 * set small at the left, the numbered section index runs across the middle,
 * availability is stated at the right, and a heavy rule closes the band. A
 * red progress rule rides on that closing rule to show reading position,
 * which is the one piece of motion the header earns.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="group flex shrink-0 items-baseline gap-2"
          aria-label="Front page"
        >
          <span className="font-[family-name:var(--font-text)] text-[0.68rem] tracking-[0.22em] uppercase text-ink transition-colors group-hover:text-accent">
            Bacaling
          </span>
          <span className="hidden font-[family-name:var(--font-text)] text-[0.58rem] tracking-[0.2em] uppercase text-ink-faint sm:inline">
            {siteConfig.issue}
          </span>
        </Link>

        <MainNav className="hidden lg:flex" />

        {/* Availability is real state a recruiter acts on, so it earns a marker. */}
        <Link
          href="/contact"
          className="group hidden shrink-0 items-center gap-2 lg:flex"
        >
          <span
            aria-hidden
            className="size-1.5 shrink-0 bg-accent transition-transform duration-300 group-hover:scale-150"
          />
          <Meta className="text-ink-muted transition-colors group-hover:text-ink">
            {contactInfo.availability.status === "open"
              ? "Available for work"
              : "Not taking work"}
          </Meta>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="section-index"
          aria-label={open ? "Close section index" : "Open section index"}
          className="flex size-9 shrink-0 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
        >
          {open ? <XIcon size={17} /> : <ListIcon size={17} />}
        </button>
      </div>

      {/* Closing rule, with the reading-position rule riding on top of it. */}
      <div className="relative h-[3px] w-full bg-rule-strong">
        <motion.div
          aria-hidden
          className="absolute inset-y-0 left-0 w-full origin-left bg-accent"
          style={{ scaleX: reduce ? 0 : progress }}
        />
      </div>

      {/* Mobile index. A full ruled list, not a floating panel. */}
      {open ? (
        <div
          id="section-index"
          className="border-b border-rule bg-paper px-4 pb-6 sm:px-6 lg:hidden"
        >
          <MainNav
            orientation="column"
            className="mt-2"
            onNavigate={() => setOpen(false)}
          />
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${contactInfo.email}`}
              className="font-[family-name:var(--font-text)] text-[0.66rem] tracking-[0.14em] uppercase text-ink underline-offset-4 hover:underline"
            >
              Email
            </a>
            {contactInfo.linkedin ? (
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-text)] text-[0.66rem] tracking-[0.14em] uppercase text-ink underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
            ) : null}
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-text)] text-[0.66rem] tracking-[0.14em] uppercase text-ink underline-offset-4 hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
