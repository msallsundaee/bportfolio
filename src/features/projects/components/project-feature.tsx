import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import { Figure, PageContainer, Rule, Section } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Caption, Deck, Headline, Meta, Nameplate } from "@/components/typography";
import type { Project } from "@/types/project";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------- shared parts */

/**
 * Break a single long paragraph into roughly equal parts on sentence
 * boundaries, so architecture notes set as real columns rather than one slab.
 */
function splitIntoParagraphs(text: string, parts: number): string[] {
  const sentences = text.match(/[^.]+\.(?:\s|$)/g)?.map((s) => s.trim());
  if (!sentences || sentences.length < parts) return [text];

  const perPart = Math.ceil(sentences.length / parts);
  return Array.from({ length: parts }, (_, i) =>
    sentences.slice(i * perPart, (i + 1) * perPart).join(" "),
  ).filter(Boolean);
}

/** Stack set as a ruled table, the way a catalogue lists materials. */
function StackTable({ stack, className }: { stack: string[]; className?: string }) {
  return (
    <div className={className}>
      <Meta className="block text-ink-faint">Built with</Meta>
      <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
        {stack.map((tech) => (
          <li
            key={tech}
            className="border border-rule px-2 py-1 font-[family-name:var(--font-text)] text-[0.65rem] tracking-[0.08em] text-ink-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Numbered feature list. Numerals in accent, hairline above each row. */
function FeatureList({
  items,
  columns = 1,
  className,
}: {
  items: string[];
  columns?: 1 | 2;
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <div className={className}>
      <Meta className="block text-ink-faint">What it does</Meta>
      <ol
        className={cn(
          "mt-3",
          columns === 2 && "sm:grid sm:grid-cols-2 sm:gap-x-8",
        )}
      >
        {items.map((item, i) => (
          <li
            key={item}
            className="flex gap-3 border-t border-rule py-2.5 font-[family-name:var(--font-text)] text-[0.95rem] leading-snug text-ink"
          >
            <span className="mt-[3px] shrink-0 font-[family-name:var(--font-text)] text-[0.6rem] text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What Bea actually did on this project. Set as an editorial pullout block. */
function Contribution({ project }: { project: Project }) {
  if (!project.contribution) return null;

  return (
    <div className="bg-ink p-6 text-paper lg:p-7">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        <Meta className="text-paper/60 uppercase tracking-[0.14em]">What I did</Meta>
      </div>
      <p className="mt-3 font-[family-name:var(--font-text)] text-[0.98rem] leading-[1.65] text-paper/90">
        {project.contribution}
      </p>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {project.liveDemo ? (
        project.liveDemoOffline ? (
          <Meta className="text-ink-faint">
            {project.liveDemo.replace(/^https?:\/\//, "")} is offline
          </Meta>
        ) : (
          <EditorialLink href={project.liveDemo} variant="text" external>
            Visit site
          </EditorialLink>
        )
      ) : null}

      {project.github ? (
        <EditorialLink href={project.github} variant="text" external>
          Source
        </EditorialLink>
      ) : (
        <Meta className="text-ink-faint">Private repository</Meta>
      )}
    </div>
  );
}

/** Standing head for every spread: number, title, standfirst. */
function SpreadHead({
  project,
  size = "large",
}: {
  project: Project;
  size?: "large" | "huge";
}) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <Meta className="text-accent">{project.context}</Meta>
        <Meta className="text-ink-faint">
          {project.year} / No. {String(project.index).padStart(2, "0")}
        </Meta>
      </div>

      {/* The role is the first thing anyone reading a case study wants. */}
      <div className="mt-3 flex items-baseline gap-3">
        <span className="h-px w-6 shrink-0 bg-accent" aria-hidden />
        <Meta className="text-ink">{project.roleTitle}</Meta>
      </div>

      {size === "huge" ? (
        <Nameplate as="h2" className="mt-4 text-ink">
          <Masked>{project.title}</Masked>
        </Nameplate>
      ) : (
        <Headline as="h2" className="mt-4 text-ink">
          <Masked>{project.title}</Masked>
        </Headline>
      )}

      <Deck className="mt-4 max-w-[46ch]">{project.subtitle}</Deck>
    </>
  );
}

/* -------------------------------------------------------------- layouts */

/**
 * A. OPENING SPREAD
 * Full-bleed plate, then the story falls into a wide text column with a drop
 * cap and the apparatus ruled off to the side.
 */
function SpreadOpening({ project }: { project: Project }) {
  // Only ever dispatched when the project has a gallery, which guarantees a
  // hero image; asserted here rather than threading an optional type through
  // every spread that only renders for projects with real screenshots.
  const heroImage = project.heroImage as string;

  return (
    <>
      <PageContainer>
        <SpreadHead project={project} size="huge" />
      </PageContainer>

      <Reveal className="mt-10 lg:mt-14">
        <div className="bleed border-y border-rule bg-paper-tint">
          <div className="relative aspect-[16/9] max-h-[74vh] w-full">
            <Image
              src={heroImage}
              alt={`${project.title} interface`}
              fill
              sizes="100vw"
              className="halftone object-cover object-top"
            />
          </div>
        </div>
      </Reveal>

      <PageContainer className="mt-3">
        <Caption>
          <span className="text-accent">Fig. {project.index}.1</span>{" "}
          {project.title} home page
        </Caption>
      </PageContainer>

      <PageContainer className="mt-12 lg:mt-16">
        {/* Prose against the apparatus. The stack is short, so it sits alone
            here and the long feature list runs full measure underneath. */}
        <div className="press-grid gap-y-10">
          <Reveal className="col-span-12 lg:col-span-7">
            <Body className="drop-cap text-[1.1rem] leading-[1.68]">
              {project.summary}
            </Body>
            {project.solution ? (
              <Body className="mt-5">{project.solution}</Body>
            ) : null}
          </Reveal>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:col-rule">
            <Reveal>
              <StackTable stack={project.techStack} />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8">
                <ProjectLinks project={project} />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="press-grid mt-12 gap-y-10">
          <Reveal className="col-span-12 lg:col-span-7">
            <FeatureList items={project.keyFeatures} columns={2} />
          </Reveal>
          {project.contribution ? (
            <Reveal delay={0.06} className="col-span-12 lg:col-span-4 lg:col-start-9">
              <Contribution project={project} />
            </Reveal>
          ) : null}
        </div>
      </PageContainer>
    </>
  );
}

/**
 * B. TYPOGRAPHIC SPREAD
 * No photograph. For work that cannot be shown, the type does the work:
 * oversized title, the feature list set as the main event in three columns.
 */
function SpreadTypographic({ project }: { project: Project }) {
  return (
    <PageContainer>
      <SpreadHead project={project} size="huge" />

      <DrawRule weight="thick" className="mt-8" />

      <div className="press-grid mt-8 gap-y-10">
        <Reveal className="col-span-12 lg:col-span-5">
          <Body className="text-[1.1rem] leading-[1.68]">{project.summary}</Body>
          <div className="mt-8">
            <ProjectLinks project={project} />
          </div>
        </Reveal>

        <Reveal delay={0.06} className="col-span-12 lg:col-span-6 lg:col-start-7 lg:col-rule">
          {project.solution ? (
            <div className="measure-2 font-[family-name:var(--font-text)] text-[0.98rem] leading-[1.6] text-ink">
              {splitIntoParagraphs(project.solution, 2).map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          ) : null}
        </Reveal>
      </div>

      {project.contribution ? (
        <Reveal className="mt-12">
          <Contribution project={project} />
        </Reveal>
      ) : null}

      <Reveal className="mt-14">
        <FeatureList items={project.keyFeatures} columns={2} />
      </Reveal>

      <Reveal className="mt-12">
        <StackTable stack={project.techStack} />
      </Reveal>
    </PageContainer>
  );
}

/**
 * C. REVERSE SPREAD
 * Narrow text column on the left, tall plate on the right. The mirror of the
 * lead story on the front page, so the eye resets.
 */
function SpreadReverse({ project }: { project: Project }) {
  // Guaranteed by renderSpread: this layout only runs when gallery.length > 0.
  const heroImage = project.heroImage as string;

  return (
    <PageContainer>
      <div className="press-grid items-start gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <SpreadHead project={project} />

          <Rule className="my-6" />

          <Reveal>
            <Body>{project.summary}</Body>
            {project.solution ? (
              <Body className="mt-4 text-[0.98rem] text-ink-muted">
                {project.solution}
              </Body>
            ) : null}
          </Reveal>

          <Reveal delay={0.06}>
            <StackTable stack={project.techStack} className="mt-8" />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              <ProjectLinks project={project} />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Figure
            index={`Fig. ${project.index}.1`}
            caption={`${project.title} interface`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-rule bg-paper-tint">
              <Image
                src={heroImage}
                alt={`${project.title} interface`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="halftone object-cover object-top"
              />
            </div>
          </Figure>
        </Reveal>
      </div>

      <div className="press-grid mt-12 gap-y-10">
        <Reveal className="col-span-12 lg:col-span-7">
          <FeatureList items={project.keyFeatures} columns={2} />
        </Reveal>
        {project.contribution ? (
          <Reveal delay={0.06} className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Contribution project={project} />
          </Reveal>
        ) : null}
      </div>
    </PageContainer>
  );
}

/**
 * D. STACKED SPREAD
 * Title across the full measure, plate beneath it at panorama crop, then the
 * text sets in three real columns underneath. The most print-like of the four.
 */
function SpreadStacked({ project }: { project: Project }) {
  // Guaranteed by renderSpread: this layout only runs when gallery.length > 0.
  const heroImage = project.heroImage as string;

  return (
    <PageContainer>
      <SpreadHead project={project} />

      <Reveal className="mt-8">
        <Figure
          index={`Fig. ${project.index}.1`}
          caption={`${project.title} interface`}
        >
          <div className="relative aspect-[21/9] w-full overflow-hidden border border-rule bg-paper-tint">
            <Image
              src={heroImage}
              alt={`${project.title} interface`}
              fill
              sizes="100vw"
              className="halftone object-cover object-top"
            />
          </div>
        </Figure>
      </Reveal>

      <Reveal className="mt-10">
        <div className="measure-3 text-[0.98rem] leading-[1.6]">
          <p className="font-[family-name:var(--font-text)] text-ink">
            {project.summary}
          </p>
          {project.solution ? (
            <p className="font-[family-name:var(--font-text)] text-ink">
              {project.solution}
            </p>
          ) : null}
        </div>
      </Reveal>

      <div className="press-grid mt-12 gap-y-10">
        <Reveal className="col-span-12 lg:col-span-5">
          <FeatureList items={project.keyFeatures} />
        </Reveal>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:col-rule">
          <Reveal>
            <StackTable stack={project.techStack} />
          </Reveal>
          {project.contribution ? (
            <Reveal delay={0.06} className="mt-8">
              <Contribution project={project} />
            </Reveal>
          ) : null}
          <Reveal delay={0.1}>
            <div className="mt-8">
              <ProjectLinks project={project} />
            </div>
          </Reveal>
        </div>
      </div>
    </PageContainer>
  );
}

/* ------------------------------------------------------------- dispatch */

/**
 * Layout is chosen from the material, not from a rotating counter. Work with
 * no usable screenshot gets the typographic treatment; everything else cycles
 * so no two consecutive spreads share a family.
 */
function renderSpread(project: Project, imagePosition: number) {
  if (project.gallery.length === 0) return <SpreadTypographic project={project} />;
  if (project.featured) return <SpreadOpening project={project} />;

  switch (imagePosition % 3) {
    case 0:
      return <SpreadReverse project={project} />;
    case 1:
      return <SpreadStacked project={project} />;
    default:
      return <SpreadOpening project={project} />;
  }
}

export function ProjectFeature({
  project,
  imagePosition,
}: {
  project: Project;
  imagePosition: number;
}) {
  return (
    <Section id={project.slug} className="scroll-mt-20">
      {renderSpread(project, imagePosition)}
    </Section>
  );
}

/* ------------------------------------------------------- case-study chrome */

/** Return path, set as a running head above the entry. */
export function CaseHead({ project }: { project: Project }) {
  return (
    <PageContainer className="pt-5 lg:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-[family-name:var(--font-text)] text-[0.66rem] tracking-[0.18em] uppercase text-ink-muted transition-colors hover:text-accent"
        >
          <ArrowLeftIcon
            size={12}
            weight="bold"
            aria-hidden
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          All projects
        </Link>
        <Meta className="text-ink-faint">
          Entry {String(project.index).padStart(2, "0")} of{" "}
          {String(projects.length).padStart(2, "0")}
        </Meta>
      </div>
    </PageContainer>
  );
}

/** Turn to the previous or next entry. Wraps at both ends. */
export function CasePagination({ project }: { project: Project }) {
  const i = projects.findIndex((p) => p.slug === project.slug);
  const previous = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <PageContainer className="mt-20 mb-6 lg:mt-28">
      <Rule weight="thick" />
      <div className="grid grid-cols-1 sm:grid-cols-2">
        <Link
          href={`/projects/${previous.slug}`}
          className="group border-b border-rule py-7 sm:border-r sm:pr-8"
        >
          <Meta className="block text-ink-faint transition-colors group-hover:text-accent">
            Previous entry
          </Meta>
          <span className="display-tight mt-2 block text-[clamp(1.5rem,3vw,2.2rem)] text-ink transition-colors group-hover:text-accent">
            {previous.title}
          </span>
        </Link>

        <Link
          href={`/projects/${next.slug}`}
          className="group border-b border-rule py-7 sm:pl-8 sm:text-right"
        >
          <Meta className="block text-ink-faint transition-colors group-hover:text-accent">
            Next entry
          </Meta>
          <span className="display-tight mt-2 block text-[clamp(1.5rem,3vw,2.2rem)] text-ink transition-colors group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      </div>
    </PageContainer>
  );
}
