import Image from "next/image";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import { PageContainer, Section } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Caption, Deck, Headline, Meta } from "@/components/typography";
import { experience } from "@/data/experience";
import { siteConfig } from "@/data/site";
import type { ExperienceType } from "@/types/experience";

const typeLabels: Record<ExperienceType, string> = {
  work: "Professional",
  internship: "Internship",
  education: "Education",
  project: "Project",
  milestone: "Milestone",
};

/**
 * THE RECORD
 *
 * Set as a ledger: the period hangs in the left margin the way a marginal
 * note does in a printed book, and the entry occupies the measure. No dots,
 * no connector line, no card. The rules carry the structure.
 */
export function ExperienceTimeline() {
  return (
    <>
      <Section aria-label="Experience masthead">
        <PageContainer className="pt-8 lg:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
            <Meta className="text-ink">The record</Meta>
            <Meta>{experience.length} entries</Meta>
          </div>

          <Headline as="h1" className="mt-8 text-ink">
            <Masked>Experience</Masked>
          </Headline>

          <Deck className="mt-5 max-w-[48ch]">
            Professional work and study to date, stated at the scope actually
            held.
          </Deck>
        </PageContainer>
      </Section>

      <Section className="mt-12 lg:mt-16">
        <PageContainer>
          <DrawRule weight="thick" />

          {experience.map((entry) => (
            <article
              key={entry.id}
              className="press-grid border-b border-rule py-9 lg:py-12"
            >
              {/* Marginal note: period and kind */}
              <Reveal className="col-span-12 lg:col-span-3">
                <Meta className="block text-accent">{entry.period}</Meta>
                <Meta className="mt-2 block text-ink-faint">
                  {typeLabels[entry.type]}
                </Meta>
                {entry.location ? (
                  <Meta className="mt-2 block text-ink-faint">
                    {entry.location}
                  </Meta>
                ) : null}
              </Reveal>

              {/* The entry */}
              <Reveal delay={0.06} className="col-span-12 lg:col-span-8 lg:col-start-5 lg:col-rule">
                <h2 className="display-tight text-[clamp(1.75rem,3.6vw,2.75rem)] text-ink">
                  {entry.title}
                </h2>
                <p className="mt-1.5 font-[family-name:var(--font-text)] text-lg italic text-ink-muted">
                  {entry.organization}
                </p>

                <Body className="mt-5 max-w-[62ch]">{entry.description}</Body>

                {entry.details && entry.details.length > 0 ? (
                  <ul className="mt-6 max-w-[68ch]">
                    {entry.details.map((detail, i) => (
                      <li
                        key={detail}
                        className="flex gap-4 border-t border-rule py-3 font-[family-name:var(--font-text)] text-[0.98rem] leading-snug text-ink"
                      >
                        <span className="mt-1 shrink-0 font-[family-name:var(--font-mono)] text-[0.6rem] text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </article>
          ))}
        </PageContainer>
      </Section>

      {/* Plate */}
      <Section aria-label="Plate" className="mt-14 lg:mt-20">
        <div className="bleed border-y border-rule">
          <div className="relative h-[34vh] min-h-[220px] w-full lg:h-[46vh]">
            <Image
              src="/editorial/stair-white.jpg"
              alt="A concrete staircase in raking light"
              fill
              sizes="100vw"
              className="object-cover grayscale"
            />
          </div>
        </div>
        <PageContainer className="mt-2.5">
          <Caption>Concrete stair. Public domain.</Caption>
        </PageContainer>
      </Section>

      <Section className="mt-14 mb-4 lg:mt-20">
        <PageContainer>
          <div className="press-grid items-center gap-y-6">
            <Deck className="col-span-12 max-w-[42ch] lg:col-span-6">
              {siteConfig.tagline}
            </Deck>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end">
              <EditorialLink href="/projects" variant="primary">
                Selected Work
              </EditorialLink>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
