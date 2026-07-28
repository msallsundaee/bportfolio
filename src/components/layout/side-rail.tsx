import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

import { contactInfo } from "@/data/contact";

type RailLink = {
  label: string;
  href: string;
  external: boolean;
  Glyph: Icon;
};

/**
 * The spine. A fixed vertical rail down the left trim carrying the contact
 * addresses, each marked with its own glyph and lettered bottom-to-top the
 * way a book spine is. It replaces the row of links that used to sit inside
 * the header bar, which is the part that made the page read as site chrome.
 *
 * Desktop only: on narrow screens these live in the section index instead.
 */
export function SideRail() {
  const links: RailLink[] = [
    {
      label: "Email",
      href: `mailto:${contactInfo.email}`,
      external: false,
      Glyph: EnvelopeSimpleIcon,
    },
    ...(contactInfo.linkedin
      ? [
          {
            label: "LinkedIn",
            href: contactInfo.linkedin,
            external: true,
            Glyph: LinkedinLogoIcon,
          },
        ]
      : []),
    {
      label: "GitHub",
      href: contactInfo.github,
      external: true,
      Glyph: GithubLogoIcon,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-20 xl:block">
      <div className="flex h-full flex-col items-center justify-between py-7">
        <span className="h-14 w-px bg-rule" aria-hidden />

        <nav
          aria-label="Contact"
          className="pointer-events-auto flex flex-col items-center gap-10"
        >
          {links.map(({ label, href, external, Glyph }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex flex-col items-center gap-4 text-ink-muted transition-colors hover:text-accent"
              title={label}
            >
              <span className="rail-text smallcaps text-[1.15rem] tracking-[0.22em]">
                {label}
              </span>
              <Glyph
                size={26}
                weight="regular"
                aria-hidden
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </nav>

        <span className="h-14 w-px bg-rule" aria-hidden />
      </div>
    </div>
  );
}
