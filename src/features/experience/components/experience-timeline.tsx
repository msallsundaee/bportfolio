import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { Ornament, PageContainer, Section } from "@/components/editorial";
import { Body, Heading, Overline } from "@/components/typography";
import { experience } from "@/data/experience";
import type { ExperienceType } from "@/types/experience";

const typeLabels: Record<ExperienceType, string> = {
  internship: "Internship",
  education: "Education",
  project: "Personal Project",
  milestone: "Milestone",
};

function TimelineEntry({
  entry,
  isLast,
}: {
  entry: (typeof experience)[number];
  isLast: boolean;
}) {
  return (
    <div className="editorial-grid gap-y-4">
      <div className="relative col-span-12 md:col-span-1 md:col-start-1">
        <div className="flex md:flex-col md:items-center">
          <span className="font-mono text-xs tracking-widest text-accent">
            {entry.period.split("—")[0]?.trim() ?? entry.period}
          </span>
          {!isLast ? (
            <div
              className="ml-4 hidden h-full min-h-[80px] w-px bg-rule md:ml-0 md:mt-4 md:block md:min-h-[120px]"
              aria-hidden
            />
          ) : null}
        </div>
      </div>

      <div className="col-span-12 md:col-span-11 md:col-start-2">
        <div className="border-l-2 border-rule pl-6 md:border-l-0 md:pl-0">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-accent-muted">
              {typeLabels[entry.type]}
            </span>
            <Ornament className="text-[0.4rem]" />
            {entry.location ? (
              <span className="font-mono text-[0.6rem] tracking-wide text-ink-muted">
                {entry.location}
              </span>
            ) : null}
          </div>

          <h3 className="font-serif text-2xl font-medium tracking-tight">
            {entry.title}
          </h3>
          <p className="mt-1 font-mono text-xs tracking-wide text-ink-muted">
            {entry.organization}
            <span className="mx-2 text-rule">·</span>
            {entry.period}
          </p>
          <Body className="mt-4 max-w-2xl text-sm leading-[1.8]">
            {entry.description}
          </Body>

          {entry.details && entry.details.length > 0 ? (
            <ul className="mt-4 space-y-2">
              {entry.details.map((detail) => (
                <li
                  key={detail}
                  className="flex gap-3 text-sm leading-relaxed text-ink-muted"
                >
                  <span className="mt-2 size-1 shrink-0 bg-accent/50" aria-hidden />
                  {detail}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function ExperienceTimeline() {
  return (
    <Section>
      <PageContainer className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="editorial-grid items-end border-b border-rule pb-10 md:pb-14">
            <div className="col-span-12 lg:col-span-6">
              <Overline className="mb-4 block">Chronicle</Overline>
              <Heading>Experience</Heading>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Body className="text-sm leading-relaxed text-ink-muted lg:text-right">
                An editorial timeline of formative work — internships, study,
                independent projects, and milestones that shaped this practice.
              </Body>
            </div>
          </div>
        </Reveal>

        <Stagger className="mt-12 space-y-12 md:mt-16 md:space-y-16">
          {experience.map((entry, index) => (
            <StaggerItem key={entry.id}>
              <TimelineEntry
                entry={entry}
                isLast={index === experience.length - 1}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </PageContainer>
    </Section>
  );
}
