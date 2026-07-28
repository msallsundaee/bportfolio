import Image from "next/image";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import {
  Byline,
  Figure,
  PageContainer,
  PullQuote,
  Section,
} from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Caption, Deck, Headline, Meta, Subhead } from "@/components/typography";
import { aboutContent } from "@/data/about";
import { contactInfo } from "@/data/contact";
import { experience } from "@/data/experience";
import { siteConfig } from "@/data/site";

/**
 * THE PROFILE
 *
 * A feature article. Standing head, byline strip, portrait running in the
 * outer column, and the body set in two real columns with a drop cap. The
 * sections Bea has not written yet simply do not appear.
 */
export function AboutArticle() {
  const { biography, personal, photo, photoCaption, journey, philosophy, interests } =
    aboutContent;

  const role = experience.find((e) => e.type === "work");
  const study = experience.find((e) => e.type === "education");

  return (
    <>
      {/* Standing head */}
      <Section aria-label="Profile masthead">
        <PageContainer className="pt-8 lg:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
            <Meta className="text-ink">Profile</Meta>
            <Meta>{siteConfig.location}</Meta>
          </div>

          <Headline as="h1" className="mt-8 max-w-[18ch] text-ink">
            <Masked>Building it, then</Masked>
            <Masked delay={0.08}>keeping it working</Masked>
          </Headline>

          <Deck className="mt-5 max-w-[54ch]">
            What I work on, which tools I keep reaching for, and the parts
            that turned out to be harder than expected.
          </Deck>

          <DrawRule className="mt-8" />

          <Byline
            className="mt-5"
            items={[
              { label: "Subject", value: siteConfig.name },
              { label: "Discipline", value: siteConfig.role },
              { label: "Based", value: siteConfig.location },
              { label: "Edition", value: siteConfig.edition },
            ]}
          />
        </PageContainer>
      </Section>

      {/* Body: portrait in the outer column, prose in the measure */}
      <Section className="mt-14 lg:mt-20">
        <PageContainer>
          <div className="press-grid items-start gap-y-12">
            <Reveal className="col-span-12 lg:col-span-4">
              {photo ? (
                <Figure caption={photoCaption}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-paper-tint">
                    <Image
                      src={photo}
                      alt={`Portrait of ${siteConfig.name}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Figure>
              ) : null}
            </Reveal>

            <Reveal delay={0.08} className="col-span-12 lg:col-span-7 lg:col-start-6 lg:col-rule">
              <Body className="drop-cap text-[1.1rem] leading-[1.7]">
                {biography}
              </Body>

              <Body className="mt-6 text-[1.05rem] leading-[1.7]">
                {siteConfig.introduction}
              </Body>

              {/* Facts run under the prose so both columns land together. */}
              <dl className="mt-10 grid gap-x-8 sm:grid-cols-2">
                {[
                  role ? ["Most recent", `${role.title}, ${role.organization}`] : null,
                  role ? ["Period", role.period] : null,
                  study ? ["Reading", study.title] : null,
                  study ? ["At", study.organization] : null,
                ]
                  .filter((x): x is string[] => Boolean(x))
                  .map(([label, value]) => (
                    <div key={label} className="border-t border-rule py-3">
                      <Meta as="dt" className="block text-ink-faint">
                        {label}
                      </Meta>
                      <dd className="mt-1 font-[family-name:var(--font-text)] text-[0.95rem] leading-snug text-ink">
                        {value}
                      </dd>
                    </div>
                  ))}
              </dl>
            </Reveal>
          </div>
        </PageContainer>
      </Section>

      {/* Plate: full-bleed supporting photograph */}
      <Section aria-label="Plate" className="mt-16 lg:mt-24">
        <div className="bleed border-y border-rule">
          <div className="relative h-[38vh] min-h-[240px] w-full lg:h-[52vh]">
            <Image
              src="/editorial/canova.jpg"
              alt="A marble sculpture in the Louvre"
              fill
              sizes="100vw"
              className="plate object-cover"
            />
          </div>
        </div>
        <PageContainer className="mt-2.5">
          <Caption>Marble sculpture, the Louvre. Public domain.</Caption>
        </PageContainer>
      </Section>

      {/*
       * Sidebar. Boxed, indented into the measure, and set a size down from
       * the article, so it reads as a break rather than a new section.
       */}
      {personal && personal.length > 0 ? (
        <Section aria-label="Elsewhere" className="mt-16 lg:mt-24">
          <PageContainer>
            <div className="press-grid">
              <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-7 lg:col-start-4">
                <div className="border border-rule bg-paper-tint px-6 py-8 sm:px-10 sm:py-11">
                  <div className="flex items-baseline gap-3">
                    <span className="h-px w-6 shrink-0 bg-accent" aria-hidden />
                    <Meta className="text-ink">Elsewhere</Meta>
                  </div>

                  <div className="mt-6 space-y-4">
                    {personal.map((paragraph) => (
                      <Body
                        key={paragraph.slice(0, 28)}
                        className="text-[1.02rem] leading-[1.7]"
                      >
                        {paragraph}
                      </Body>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </PageContainer>
        </Section>
      ) : null}

      {/* Optional sections, printed only when Bea has written them */}
      {philosophy ? (
        <Section className="mt-16 lg:mt-24">
          <PageContainer>
            <div className="press-grid">
              <div className="col-span-12 lg:col-span-8 lg:col-start-3">
                <PullQuote attribution="On practice">{philosophy}</PullQuote>
              </div>
            </div>
          </PageContainer>
        </Section>
      ) : null}

      {journey && journey.length > 0 ? (
        <Section className="mt-16 lg:mt-24">
          <PageContainer>
            <Subhead className="text-ink">Working history</Subhead>
            <DrawRule weight="thick" className="mt-4" />
            <ol className="press-grid mt-8 gap-y-8">
              {journey.map((entry) => (
                <li key={entry.year} className="col-span-12 sm:col-span-6 lg:col-span-3">
                  <Meta className="text-accent">{entry.year}</Meta>
                  <h3 className="display-tight mt-2 text-xl text-ink">
                    {entry.title}
                  </h3>
                  <Body className="mt-2 text-[0.95rem]">{entry.text}</Body>
                </li>
              ))}
            </ol>
          </PageContainer>
        </Section>
      ) : null}

      {interests && interests.length > 0 ? (
        <Section className="mt-16 lg:mt-24">
          <PageContainer>
            <Subhead className="text-ink">Currently reading around</Subhead>
            <ol className="mt-6 max-w-[60ch]">
              {interests.map((interest, i) => (
                <li
                  key={interest}
                  className="flex gap-4 border-t border-rule py-3 font-[family-name:var(--font-text)] text-[1.05rem] text-ink"
                >
                  <span className="mt-1 font-[family-name:var(--font-text)] text-[0.62rem] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {interest}
                </li>
              ))}
            </ol>
          </PageContainer>
        </Section>
      ) : null}

      {/* Turn to the next section */}
      <Section className="mt-16 mb-4 lg:mt-24">
        <PageContainer>
          <DrawRule weight="thick" />
          <div className="press-grid mt-6 items-center gap-y-6">
            <Deck className="col-span-12 max-w-[40ch] lg:col-span-6">
              The projects are next, with the stack and the scope for each.
            </Deck>
            <div className="col-span-12 flex flex-wrap gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
              <EditorialLink href="/projects" variant="primary">
                Selected Work
              </EditorialLink>
              <EditorialLink href={`mailto:${contactInfo.email}`} variant="secondary">
                Get in touch
              </EditorialLink>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
