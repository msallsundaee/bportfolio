import Link from "next/link";

import { PageContainer, Rule } from "@/components/editorial";
import { Meta } from "@/components/typography";
import { mainNavigation } from "@/data/navigation";
import { contactInfo } from "@/data/contact";
import { siteConfig } from "@/data/site";

/**
 * Colophon. Where a magazine prints who set the type, on what, and how to
 * reach the desk. Inverted so the page closes on a solid block of ink.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-paper">
      <PageContainer className="py-14 lg:py-20">
        <div className="press-grid items-start gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <p className="display-tight text-[clamp(2rem,5vw,3.5rem)] leading-[0.9] text-paper">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-xs font-[family-name:var(--font-text)] text-[0.95rem] leading-relaxed text-paper/70">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="col-span-6 lg:col-span-3 lg:col-start-7">
            <Meta className="block text-paper/50">Sections</Meta>
            <ul className="mt-4 space-y-2.5">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-[family-name:var(--font-text)] text-[0.95rem] text-paper/85 underline-offset-4 transition-colors hover:text-paper hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 lg:col-span-3">
            <Meta className="block text-paper/50">Desk</Meta>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="font-[family-name:var(--font-text)] text-[0.95rem] break-all text-paper/85 underline-offset-4 transition-colors hover:text-paper hover:underline"
                >
                  {contactInfo.email}
                </a>
              </li>
              {contactInfo.linkedin ? (
                <li>
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[family-name:var(--font-text)] text-[0.95rem] text-paper/85 underline-offset-4 transition-colors hover:text-paper hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[family-name:var(--font-text)] text-[0.95rem] text-paper/85 underline-offset-4 transition-colors hover:text-paper hover:underline"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Rule className="mt-14 bg-paper/25" />

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Meta className="text-paper/50">
            {siteConfig.issue}, {siteConfig.edition}
          </Meta>
          <Meta className="text-paper/50">
            Set in Anton, Newsreader, and JetBrains Mono
          </Meta>
        </div>
      </PageContainer>
    </footer>
  );
}
