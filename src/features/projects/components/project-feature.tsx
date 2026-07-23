import Image from "next/image";

import { Reveal } from "@/components/animations/reveal";
import { Figure, Ornament, Rule, Section } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Caption, Heading, Label, Overline } from "@/components/typography";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils";

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted">
      <span>No. {String(project.index).padStart(2, "0")}</span>
      <Ornament className="text-[0.5rem]" />
      <span>{project.year}</span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-6">
      <EditorialLink href={project.github} variant="text" external>
        GitHub
      </EditorialLink>
      {project.liveDemo ? (
        <EditorialLink href={project.liveDemo} variant="text" external>
          Live Demo
        </EditorialLink>
      ) : null}
    </div>
  );
}

function ContentBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="mb-3 block text-accent">{label}</Label>
      <Body className="text-sm leading-[1.8] sm:text-base">{children}</Body>
    </div>
  );
}

function ListBlock({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  return (
    <div>
      <Label className="mb-3 block text-accent">{label}</Label>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-sm leading-relaxed text-ink/90 sm:text-base"
          >
            <span className="mt-2 size-1 shrink-0 bg-accent/60" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechStack({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="border border-rule px-2.5 py-1 font-mono text-[0.65rem] tracking-wide uppercase text-ink-muted"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function Gallery({ images, title }: { images: string[]; title: string }) {
  return (
    <div className="editorial-grid gap-4">
      {images.map((src, i) => (
        <Figure
          key={src}
          caption={`${title} — Fig. ${i + 1}`}
          className={cn(
            i === 0 ? "col-span-12 md:col-span-8" : "col-span-12 md:col-span-4",
          )}
        >
          <div className="relative aspect-[16/10] overflow-hidden border border-rule bg-secondary">
            <Image
              src={src}
              alt={`${title} gallery ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </Figure>
      ))}
    </div>
  );
}

function LayoutSpread({ project }: { project: Project }) {
  return (
    <>
      <div className="editorial-grid items-start gap-y-10">
        <Reveal className="col-span-12 lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-rule bg-secondary lg:aspect-auto lg:min-h-[520px]">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority={project.featured}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="col-span-12 lg:col-span-5">
          <ProjectMeta project={project} />
          <Heading className="mt-4 mb-2">{project.title}</Heading>
          <Caption className="mb-6 block text-sm normal-case tracking-normal">
            {project.subtitle}
          </Caption>
          <Body className="mb-8 text-lg leading-relaxed">{project.summary}</Body>
          <TechStack stack={project.techStack} />
          <div className="mt-8">
            <ProjectLinks project={project} />
          </div>
        </Reveal>
      </div>

      <Rule className="my-12 md:my-16" />

      <div className="editorial-grid gap-y-10">
        <Reveal className="col-span-12 md:col-span-6">
          <ContentBlock label="The Problem">{project.problem}</ContentBlock>
        </Reveal>
        <Reveal delay={0.05} className="col-span-12 md:col-span-6">
          <ContentBlock label="The Solution">{project.solution}</ContentBlock>
        </Reveal>
        <Reveal delay={0.1} className="col-span-12 md:col-span-4">
          <ListBlock label="Key Features" items={project.keyFeatures} />
        </Reveal>
        <Reveal delay={0.15} className="col-span-12 md:col-span-4">
          <ListBlock label="Challenges" items={project.challenges} />
        </Reveal>
        <Reveal delay={0.2} className="col-span-12 md:col-span-4">
          <ListBlock label="Lessons Learned" items={project.lessonsLearned} />
        </Reveal>
      </div>

      <Rule className="my-12 md:my-16" />
      <Reveal>
        <Overline className="mb-6 block">Gallery</Overline>
        <Gallery images={project.gallery} title={project.title} />
      </Reveal>
    </>
  );
}

function LayoutCentered({ project }: { project: Project }) {
  return (
    <>
      <Reveal className="mx-auto max-w-3xl text-center">
        <ProjectMeta project={project} />
        <Heading className="mt-4 mb-2">{project.title}</Heading>
        <Caption className="mb-8 block text-sm normal-case tracking-normal">
          {project.subtitle}
        </Caption>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative mx-auto mt-8 aspect-[21/9] max-w-5xl overflow-hidden border border-rule bg-secondary">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </Reveal>

      <Reveal delay={0.15} className="mx-auto mt-12 max-w-2xl">
        <Body className="text-center text-lg leading-[1.85]">{project.summary}</Body>
        <div className="mt-8 flex justify-center">
          <TechStack stack={project.techStack} />
        </div>
      </Reveal>

      <Rule className="my-12 md:my-16" />

      <div className="mx-auto max-w-2xl space-y-10">
        <Reveal>
          <ContentBlock label="The Problem">{project.problem}</ContentBlock>
        </Reveal>
        <Reveal delay={0.05}>
          <ContentBlock label="The Solution">{project.solution}</ContentBlock>
        </Reveal>
      </div>

      <div className="editorial-grid mt-14 gap-y-10">
        <Reveal className="col-span-12 lg:col-span-4">
          <ListBlock label="Key Features" items={project.keyFeatures} />
        </Reveal>
        <Reveal delay={0.05} className="col-span-12 lg:col-span-4">
          <ListBlock label="Challenges" items={project.challenges} />
        </Reveal>
        <Reveal delay={0.1} className="col-span-12 lg:col-span-4">
          <ListBlock label="Lessons Learned" items={project.lessonsLearned} />
        </Reveal>
      </div>

      <div className="mt-10 flex justify-center">
        <ProjectLinks project={project} />
      </div>

      <Rule className="my-12 md:my-16" />
      <Reveal>
        <Gallery images={project.gallery} title={project.title} />
      </Reveal>
    </>
  );
}

function LayoutAsymmetric({ project }: { project: Project }) {
  return (
    <>
      <div className="editorial-grid">
        <Reveal className="col-span-12 lg:col-span-8">
          <ProjectMeta project={project} />
          <Heading className="mt-4 mb-8">{project.title}</Heading>
          <Body className="max-w-prose text-xl leading-[1.85]">{project.summary}</Body>
        </Reveal>
        <Reveal delay={0.1} className="col-span-12 lg:col-span-4">
          <div className="relative aspect-[3/4] overflow-hidden border border-rule bg-secondary">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
          <Caption className="mt-3 block">{project.subtitle}</Caption>
        </Reveal>
      </div>

      <Rule className="my-12 md:my-16" />

      <div className="editorial-grid gap-y-10">
        <Reveal className="col-span-12 lg:col-span-3">
          <Overline className="mb-4 block">Tech Stack</Overline>
          <TechStack stack={project.techStack} />
          <div className="mt-8">
            <ProjectLinks project={project} />
          </div>
        </Reveal>
        <Reveal delay={0.05} className="col-span-12 lg:col-span-5">
          <ContentBlock label="The Problem">{project.problem}</ContentBlock>
          <div className="mt-8">
            <ContentBlock label="The Solution">{project.solution}</ContentBlock>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="col-span-12 lg:col-span-4">
          <ListBlock label="Key Features" items={project.keyFeatures} />
          <div className="mt-8">
            <ListBlock label="Challenges" items={project.challenges} />
          </div>
          <div className="mt-8">
            <ListBlock label="Lessons Learned" items={project.lessonsLearned} />
          </div>
        </Reveal>
      </div>

      <Rule className="my-12 md:my-16" />
      <Reveal>
        <Overline className="mb-6 block">Gallery</Overline>
        <Gallery images={project.gallery} title={project.title} />
      </Reveal>
    </>
  );
}

const layouts = [LayoutSpread, LayoutCentered, LayoutAsymmetric] as const;

export function ProjectFeature({ project }: { project: Project }) {
  const Layout = layouts[(project.index - 1) % layouts.length];

  return (
    <Section id={project.slug} className="scroll-mt-24">
      <Layout project={project} />
    </Section>
  );
}

export function ProjectsMasthead() {
  return (
    <Reveal>
      <div className="editorial-grid items-end border-b border-rule pb-10 md:pb-14">
        <div className="col-span-12 lg:col-span-8">
          <Overline className="mb-4 block">Selected Works</Overline>
          <Heading>Projects</Heading>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:text-right">
          <Body className="text-sm leading-relaxed text-ink-muted">
            Feature stories from recent commissions — each project documented with
            the same care given to a museum catalog entry.
          </Body>
        </div>
      </div>
    </Reveal>
  );
}

export function ProjectsTableOfContents({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <nav aria-label="Project index" className="mb-16 md:mb-20">
      <Overline className="mb-6 block">Table of Contents</Overline>
      <ol className="divide-y divide-rule border-y border-rule">
        {projects.map((project) => (
          <li key={project.slug}>
            <a
              href={`#${project.slug}`}
              className="group flex flex-col gap-2 py-5 transition-colors hover:text-accent sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-accent">
                  {String(project.index).padStart(2, "0")}
                </span>
                <span className="font-serif text-xl font-medium group-hover:text-accent">
                  {project.title}
                </span>
              </span>
              <span className="font-mono text-[0.65rem] tracking-widest uppercase text-ink-muted sm:pl-4">
                {project.year}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
