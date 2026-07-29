import Image from "next/image";
import Link from "next/link";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import { Figure, PageContainer, Rule, Section, Slug } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Caption, Deck, Meta, Nameplate, Subhead } from "@/components/typography";
import { homeContent } from "@/data/home";
import { getFeaturedProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

/**
 * FRONT PAGE
 *
 * Four compositions, no two from the same family:
 *   1. Cover        - portrait overlapping the nameplate, ghost type behind
 *   2. Lead story   - 7/5 asymmetric split, art left, ruled column right
 *   3. Plate        - full-bleed photograph, caption in the margin
 *   4. Contents     - ruled rows that reverse out on hover
 */

/* ---------------------------------------------------------------- 1 */

/**
 * The cover.
 *
 * The portrait sits in the middle of the measure and the nameplate runs
 * across it, so the type and the picture occupy the same space instead of
 * sitting in separate boxes. A ghosted outline word runs underneath the whole
 * thing. Everything is stacked plainly below the `lg` breakpoint, where
 * overlapping would only cost legibility.
 */
function Cover() {
  return (
    <Section aria-label="Cover" className="relative overflow-hidden">
      <PageContainer className="relative pt-5 pb-10 lg:pt-8 lg:pb-20">
        {/* Dateline */}
        <div className="relative z-20 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <Meta className="text-ink">Full Stack Web Developer</Meta>
          <Meta className="text-ink-faint">
            {siteConfig.location} / {siteConfig.edition}
          </Meta>
        </div>
        <Rule className="relative z-20 mt-3" />

        <div className="relative mt-5 lg:mt-5">
          {/* Ghost word, sunk behind the picture and clipped to the measure. */}
          <span
            aria-hidden
            className="outline-type pointer-events-none absolute inset-x-0 top-[14%] z-0 hidden text-center text-[13vw] lg:block"
          >
            Portfolio
          </span>

          {/*
           * The figure is cut out of its background, so she stands directly
           * on the page. The first line of the nameplate sits behind her
           * shoulders and the second crosses her body: the face is never
           * covered, which is the whole point of using a portrait.
           */}
          <div className="press-grid relative items-end">
            <Reveal
              delay={0.2}
              className="relative z-10 col-span-8 col-start-3 sm:col-span-6 sm:col-start-4 lg:col-span-4 lg:col-start-5"
            >
              <div className="figure-fade relative aspect-[4/5] w-full">
                <Image
                  src="/images/portrait-cutout.png"
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 66vw, (max-width: 1024px) 50vw, 34vw"
                  className="object-contain object-bottom"
                />
              </div>
            </Reveal>
          </div>

          {/* Line one: behind the figure, level with her shoulders. */}
          <div className="pointer-events-none absolute inset-x-0 top-[46%] z-[5] hidden lg:block">
            <Nameplate
              as="div"
              className="text-ink text-[clamp(2.6rem,11vw,8.5rem)]"
            >
              <Masked>Bea Clarise</Masked>
            </Nameplate>
          </div>

          {/* Line two: in front of the figure, crossing the body. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[6%] z-20 hidden lg:block">
            <Nameplate
              as="div"
              className="text-accent text-[clamp(2.6rem,11vw,8.5rem)] lg:pl-[22vw]"
            >
              <Masked delay={0.08}>Bacaling</Masked>
            </Nameplate>
          </div>

          {/* Below lg the same words simply stack under the picture. */}
          <div className="mt-6 lg:hidden">
            <Nameplate as="div" className="text-ink text-[clamp(2.6rem,11.5vw,9rem)]">
              <Masked>Bea Clarise</Masked>
              <Masked delay={0.08} className="text-accent">
                Bacaling
              </Masked>
            </Nameplate>
          </div>
        </div>

        {/* Screen-reader heading, since the visible nameplate is split. */}
        <h1 className="sr-only">{siteConfig.name}</h1>

        {/* Standfirst, entry points, and the folio. */}
        <div className="press-grid mt-12 items-end gap-y-8 lg:mt-16">
          <Reveal delay={0.28} className="col-span-12 lg:col-span-8">
            <Deck className="max-w-[62ch] text-ink">{homeContent.deck}</Deck>
          </Reveal>

          <Reveal
            delay={0.34}
            className="col-span-12 flex flex-wrap items-center gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end"
          >
            <EditorialLink href={homeContent.primaryCta.href} variant="primary">
              {homeContent.primaryCta.label}
            </EditorialLink>
            <EditorialLink href={homeContent.secondaryCta.href} variant="secondary">
              {homeContent.secondaryCta.label}
            </EditorialLink>
          </Reveal>

          <div className="col-span-12 lg:col-span-1 lg:col-start-12 lg:text-right">
            <Meta className="text-ink-faint">01</Meta>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- 2 */

function LeadStory() {
  const lead = getFeaturedProject();
  // The featured project always ships with a real screenshot.
  const heroImage = lead.heroImage as string;

  return (
    <Section aria-label="Lead story" className="border-t border-rule">
      <PageContainer className="py-14 lg:py-24">
        <Slug className="mb-8">Lead Story</Slug>

        <div className="press-grid items-start gap-y-10">
          <Reveal className="col-span-12 lg:col-span-7">
            <Figure
              index="Fig. 1"
              caption={`${lead.title}. ${lead.liveDemo?.replace(/^https?:\/\//, "")}`}
            >
              <Link
                href={`/projects/${lead.slug}`}
                className="group block overflow-hidden border border-rule bg-paper-tint"
              >
                <div className="relative aspect-[16/11]">
                  <Image
                    src={heroImage}
                    alt={`${lead.title} home page`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="halftone object-cover object-top"
                  />
                </div>
              </Link>
            </Figure>
          </Reveal>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:col-rule">
            <Reveal>
              <Meta className="text-accent">{lead.context}</Meta>
              <h2 className="display-tight mt-3 text-[clamp(2.2rem,4.4vw,3.4rem)] text-ink">
                {lead.title}
              </h2>
              <Rule className="my-5" />
              <Body className="text-ink">{lead.summary}</Body>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-7">
                {[
                  ["Role", lead.roleTitle],
                  ["Year", lead.year],
                  ["Stack", lead.techStack.slice(0, 3).join(", ")],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 border-t border-rule py-2.5"
                  >
                    <Meta as="dt" className="text-ink-faint">
                      {label}
                    </Meta>
                    <dd className="text-right font-[family-name:var(--font-text)] text-[0.9rem] text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <EditorialLink
                href={`/projects/${lead.slug}`}
                variant="text"
                className="mt-7"
              >
                Read the case
              </EditorialLink>
            </Reveal>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- 3 */

/** A full-bleed plate, breathing room before the index. */
function Plate() {
  return (
    <Section aria-label="Plate">
      <div className="relative h-[42vh] min-h-[260px] w-full lg:h-[56vh]">
        <Image
          src="/editorial/marble.jpg"
          alt="A marble head, carved in the classical manner"
          fill
          sizes="100vw"
          className="plate object-cover"
        />
      </div>
      <PageContainer className="py-3">
        <Caption>Marble head. Public domain.</Caption>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- 4 */

function ContentsIndex() {
  return (
    <Section aria-label="Contents">
      <PageContainer className="py-14 lg:py-24">
        <div className="flex items-baseline justify-between gap-6">
          <Subhead className="text-ink">In This Issue (Projects)</Subhead>
          <Meta className="hidden sm:block">{projects.length} entries</Meta>
        </div>

        <DrawRule weight="thick" className="mt-5" />

        <ol>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b border-rule py-5 transition-colors duration-200 hover:bg-ink sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6 sm:px-3"
              >
                <span className="font-[family-name:var(--font-text)] text-[0.72rem] text-accent transition-colors group-hover:text-paper">
                  {String(project.index).padStart(2, "0")}
                </span>

                <span className="min-w-0">
                  <span className="display-tight block text-[clamp(1.5rem,3.4vw,2.6rem)] text-ink transition-colors group-hover:text-paper">
                    {project.title}
                  </span>
                  <span className="mt-1 block font-[family-name:var(--font-text)] text-[0.95rem] leading-snug text-ink-muted transition-colors group-hover:text-paper/70">
                    {project.subtitle}
                  </span>
                </span>

                <span className="col-start-2 mt-2 sm:col-start-3 sm:mt-0 sm:text-right">
                  <Meta className="transition-colors group-hover:text-paper/60">
                    {project.roleTitle}
                  </Meta>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <Reveal className="mt-10">
          <Caption className="max-w-[54ch]">
            A collection of client work and personal projects, each built to solve a different problem and explore new ideas in design and development.
          </Caption>
        </Reveal>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- */

export function HomeCover() {
  return (
    <>
      <Cover />
      <LeadStory />
      <Plate />
      <ContentsIndex />
    </>
  );
}
