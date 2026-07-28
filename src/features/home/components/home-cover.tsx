import Image from "next/image";
import Link from "next/link";

import { DrawRule, Masked, Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { Figure, PageContainer, Rule, Section, Slug } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Caption, Deck, Meta, Nameplate, Subhead } from "@/components/typography";
import { contactInfo } from "@/data/contact";
import { getFeaturedProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * FRONT PAGE
 *
 * Five compositions, no two from the same family:
 *   1. Nameplate poster - type at trim scale, dateline band, entry points
 *   2. Lead story       - 7/5 asymmetric split, art left, ruled column right
 *   3. Ledger band      - inverted ink, mono numerals, vertical rules
 *   4. Plate            - full-bleed photograph, caption in the margin
 *   5. Contents index   - ruled rows that reverse out on hover
 */

/* ---------------------------------------------------------------- 1 */

/**
 * Masthead contact block. Set as one compact ruled row of three columns so
 * the poster still closes above the fold.
 */
function ContactLines() {
  const lines = [
    { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    contactInfo.linkedin
      ? { label: "LinkedIn", value: "in/bea-clarise-bacaling", href: contactInfo.linkedin }
      : null,
    { label: "GitHub", value: "msallsundaee", href: contactInfo.github },
  ].filter((x): x is { label: string; value: string; href: string } => Boolean(x));

  return (
    // The email is the longest address, so it gets the wider column.
    <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-[1.5fr_1fr_1fr]">
      {lines.map((line, i) => (
        // On a phone the poster only has room for the two addresses that
        // matter most; GitHub is one tap away in the section index.
        <li
          key={line.label}
          className={cn("min-w-0", i === 2 && "hidden sm:block")}
        >
          <a
            href={line.href}
            {...(line.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group block border-t border-rule pt-2 pb-1"
          >
            <Meta className="block text-ink-faint transition-colors group-hover:text-accent">
              {line.label}
            </Meta>
            <span className="mt-1 block truncate font-[family-name:var(--font-text)] text-[0.9rem] text-ink underline-offset-4 group-hover:underline">
              {line.value}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function NameplatePoster() {
  return (
    <Section
      aria-label="Masthead"
      className="flex min-h-[calc(100dvh-3.5rem)] flex-col"
    >
      <PageContainer className="flex flex-1 flex-col pt-4 pb-5 lg:pt-8 lg:pb-8">
        {/* Dateline: role, place, edition. One line, hairline-boxed. */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
          <Meta className="text-ink">{siteConfig.role}</Meta>
          <Meta className="hidden sm:block">{siteConfig.location}</Meta>
          <Meta>{siteConfig.edition}</Meta>
        </div>

        <div className="press-grid flex-1 content-center items-center gap-y-5 py-5 sm:gap-y-8 lg:py-8">
          {/* Type side */}
          <div className="col-span-12 lg:col-span-7">
            {/*
             * The nameplate is bound to viewport height as well as width, so
             * a short laptop screen does not push the entry points under the
             * fold the way a pure vw clamp would.
             */}
            <Nameplate className="text-ink text-[clamp(2.9rem,min(12vw,15vh),9.5rem)]">
              <Masked>Bea Clarise</Masked>
              <Masked delay={0.08} className="text-accent">
                Bacaling
              </Masked>
            </Nameplate>

            <Reveal delay={0.2}>
              <Deck className="mt-5 max-w-[38ch] text-ink">{siteConfig.deck}</Deck>
            </Reveal>
          </div>

          {/*
           * Portrait side. A red plate sits behind the frame, offset like a
           * mis-registered second pass on a press, and the picture crosses
           * the column rule into the type side.
           */}
          <Reveal
            delay={0.26}
            className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9"
          >
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2 translate-y-2 bg-accent lg:translate-x-3 lg:translate-y-3"
              />
              {/* Height is capped so the poster always closes above the fold. */}
              <div className="relative aspect-[4/5] max-h-[26vh] w-full overflow-hidden border border-ink bg-paper-tint sm:max-h-[38vh] lg:max-h-[44vh]">
                <Image
                  src="/images/portrait.jpg"
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 33vw"
                  className="object-cover object-top grayscale contrast-[1.06]"
                />
              </div>
            </div>
            <Caption className="mt-2.5 block">
              {siteConfig.name}, {siteConfig.location}
            </Caption>
          </Reveal>
        </div>

        <DrawRule weight="thick" />

        {/* Contact and entry points share the baseline of the poster. */}
        <div className="press-grid mt-6 items-end gap-y-8">
          <Reveal delay={0.1} className="col-span-12 sm:col-span-7 lg:col-span-7">
            <ContactLines />
          </Reveal>

          <Reveal
            delay={0.18}
            className="col-span-12 flex flex-wrap gap-3 sm:col-span-5 lg:col-span-4 lg:col-start-9 lg:justify-end"
          >
            <EditorialLink href={siteConfig.primaryCta.href} variant="primary">
              {siteConfig.primaryCta.label}
            </EditorialLink>
            <EditorialLink href={siteConfig.secondaryCta.href} variant="secondary">
              {siteConfig.secondaryCta.label}
            </EditorialLink>
          </Reveal>
        </div>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- 2 */

function LeadStory() {
  const lead = getFeaturedProject();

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
                    src={lead.heroImage}
                    alt={`${lead.title} home page`}
                    fill
                    priority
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
                  ["Role", lead.role === "solo" ? "Sole developer" : "Team"],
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
                    <dd className="text-right font-[family-name:var(--font-mono)] text-[0.72rem] text-ink">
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

/** Figures are derived from the real project data, never invented. */
function LedgerBand() {
  const client = projects.filter((p) => p.context.startsWith("Client work")).length;
  const solo = projects.filter((p) => p.role === "solo").length;

  const entries = [
    { figure: String(projects.length), label: "Projects documented" },
    { figure: String(client), label: "Shipped for paying clients" },
    { figure: String(solo), label: "Built end to end, solo" },
  ];

  return (
    <Section aria-label="At a glance" className="bg-ink text-paper">
      <PageContainer className="py-12 lg:py-16">
        {/*
         * A ruled ledger, not three cards. Each cell carries a full-width
         * hairline across the top so the grid stays legible even though a
         * single numeral is a narrow glyph. Hierarchy comes from scale.
         */}
        <Stagger className="press-grid gap-y-10">
          {entries.map((entry, i) => (
            <StaggerItem key={entry.label} className="col-span-12 sm:col-span-4">
              <div className="h-px w-full bg-paper/25" aria-hidden />
              <p
                className={
                  i === 0
                    ? "display-tight mt-5 text-[clamp(4.5rem,13vw,10rem)] leading-[0.8] text-paper"
                    : "display-tight mt-5 text-[clamp(3rem,8vw,6rem)] leading-[0.8] text-paper/80"
                }
              >
                {entry.figure}
              </p>
              <p className="mt-4 max-w-[20ch] font-[family-name:var(--font-mono)] text-[0.68rem] leading-relaxed tracking-[0.16em] uppercase text-paper/55">
                {entry.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- 4 */

/** A full-bleed plate. Breathing room between the ledger and the index. */
function Plate() {
  return (
    <Section aria-label="Plate" className="bg-ink">
      <div className="relative h-[42vh] min-h-[260px] w-full lg:h-[56vh]">
        <Image
          src="/editorial/typecase.jpg"
          alt="A case of assorted wood type"
          fill
          sizes="100vw"
          className="object-cover opacity-90 grayscale"
        />
      </div>
      <PageContainer className="py-3">
        <Caption className="text-paper/50">
          Wood type, assorted. Public domain.
        </Caption>
      </PageContainer>
    </Section>
  );
}

/* ---------------------------------------------------------------- 5 */

function ContentsIndex() {
  return (
    <Section aria-label="Contents">
      <PageContainer className="py-14 lg:py-24">
        <div className="flex items-baseline justify-between gap-6">
          <Subhead className="text-ink">In This Issue</Subhead>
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
                <span className="font-[family-name:var(--font-mono)] text-[0.72rem] text-accent transition-colors group-hover:text-paper">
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
                    {project.year}
                  </Meta>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <Reveal className="mt-10">
          <Caption className="max-w-[54ch]">
            Every entry is documented with its verified stack, its scope, and
            the share of the work that was mine.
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
      <NameplatePoster />
      <LeadStory />
      <LedgerBand />
      <Plate />
      <ContentsIndex />
    </>
  );
}
