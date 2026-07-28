import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import { PageContainer, Section } from "@/components/editorial";
import { Body, Caption, Deck, Headline, Meta } from "@/components/typography";
import type { Project } from "@/types/project";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * THE CONTENTS PAGE
 *
 * Entries are not a repeating card grid. The lead runs across the full
 * measure, the next two share a spread, and the remaining three set as a
 * narrower band, so the page has the rhythm of a printed contents rather
 * than a uniform index of tiles.
 */

/**
 * Renders the screenshot when one exists. When it doesn't (a project with no
 * public interface to show, or design-only work with no shipped screen), the
 * plate becomes a plain ruled tile instead of a faked or borrowed image.
 */
function Plate({
  project,
  ratio,
  sizes,
  priority,
}: {
  project: Project;
  ratio: string;
  sizes: string;
  priority?: boolean;
}) {
  if (!project.heroImage) {
    return (
      <div
        className={cn(
          "relative flex w-full items-end border border-rule bg-paper-tint p-6",
          ratio,
        )}
      >
        <span className="display-tight text-[clamp(1.6rem,3vw,2.4rem)] text-ink-faint">
          {project.title}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-rule bg-paper-tint",
        ratio,
      )}
    >
      <Image
        src={project.heroImage}
        alt={`${project.title} interface`}
        fill
        priority={priority}
        sizes={sizes}
        className="halftone object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
      />
    </div>
  );
}

function EntryMeta({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span className="font-[family-name:var(--font-text)] text-[0.7rem] text-accent">
        {String(project.index).padStart(2, "0")}
      </span>
      <Meta className="text-ink">{project.roleTitle}</Meta>
      <Meta className="text-ink-faint">{project.year}</Meta>
    </div>
  );
}

/** Lead entry: plate on the left, story on the right, full measure. */
function LeadEntry({ project }: { project: Project }) {
  return (
    <Reveal>
      <Link
        href={`/projects/${project.slug}`}
        className="group block border-t border-rule pt-8"
      >
        <div className="press-grid items-center gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <Plate
              project={project}
              ratio="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
            />
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:col-rule">
            <EntryMeta project={project} />
            <h2 className="display-tight mt-3 text-[clamp(2.4rem,5vw,4rem)] text-ink transition-colors group-hover:text-accent">
              {project.title}
            </h2>
            <Body className="mt-4 text-[1rem]">{project.subtitle}</Body>
            <span className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-0.5 font-[family-name:var(--font-text)] text-[0.68rem] tracking-[0.16em] uppercase text-ink transition-colors group-hover:border-accent group-hover:text-accent">
              Read the case
              <ArrowRightIcon size={12} weight="bold" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/** Secondary and tertiary entries: plate above, story beneath. */
function StackedEntry({
  project,
  ratio,
  sizes,
  size,
}: {
  project: Project;
  ratio: string;
  sizes: string;
  size: "medium" | "small";
}) {
  return (
    <Reveal>
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col border-t border-rule pt-6"
      >
        <Plate project={project} ratio={ratio} sizes={sizes} />
        <div className="mt-5">
          <EntryMeta project={project} />
          <h2
            className={cn(
              "display-tight mt-2.5 text-ink transition-colors group-hover:text-accent",
              size === "medium"
                ? "text-[clamp(1.8rem,3.4vw,2.6rem)]"
                : "text-[clamp(1.4rem,2.4vw,1.9rem)]",
            )}
          >
            {project.title}
          </h2>
          <Caption className="mt-2 block text-[0.8rem] leading-snug">
            {project.subtitle}
          </Caption>
        </div>
      </Link>
    </Reveal>
  );
}

export function ProjectIndex() {
  const [lead, ...rest] = projects;
  const spread = rest.slice(0, 2);
  const band = rest.slice(2);

  return (
    <>
      <Section aria-label="Projects masthead">
        <PageContainer className="pt-5 lg:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
            <Meta className="text-ink">Selected work</Meta>
            <Meta>{projects.length} entries</Meta>
          </div>

          <div className="press-grid mt-8 items-end gap-y-6">
            <Headline as="h1" className="col-span-12 text-ink lg:col-span-5">
              <Masked>Projects</Masked>
            </Headline>

            <Deck className="col-span-12 max-w-[50ch] lg:col-span-6 lg:col-start-7">
              Client work, coursework, and things I built to find out how they
              worked. Each entry lists the stack and what I actually did on it.
            </Deck>
          </div>
        </PageContainer>

        <Reveal className="mt-10 lg:mt-14">
          <div className="bleed">
            <div className="relative h-[26vh] min-h-[180px] w-full lg:h-[32vh]">
              <Image
                src="/editorial/forum-engraving.jpg"
                alt="Engraved view of the Roman Forum, Hieronymus Cock, c. 1550"
                fill
                sizes="100vw"
                className="plate object-cover"
              />
            </div>
          </div>
        </Reveal>
      </Section>

      <Section className="mt-14 lg:mt-20">
        <PageContainer>
          <DrawRule weight="thick" />

          <div className="mt-10 lg:mt-14">
            <LeadEntry project={lead} />
          </div>

          <div className="press-grid mt-14 gap-y-12 lg:mt-20">
            {spread.map((project) => (
              <div key={project.slug} className="col-span-12 md:col-span-6">
                <StackedEntry
                  project={project}
                  ratio="aspect-[4/3]"
                  sizes="(max-width: 768px) 100vw, 46vw"
                  size="medium"
                />
              </div>
            ))}
          </div>

          <div className="press-grid mt-14 gap-y-12 lg:mt-20">
            {band.map((project) => (
              <div key={project.slug} className="col-span-12 sm:col-span-6 lg:col-span-4">
                <StackedEntry
                  project={project}
                  ratio="aspect-[3/2]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 30vw"
                  size="small"
                />
              </div>
            ))}
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
