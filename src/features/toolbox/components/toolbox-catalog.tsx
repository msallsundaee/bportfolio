import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { PageContainer, Rule, Section } from "@/components/editorial";
import { Body, Heading, Overline } from "@/components/typography";
import { groupSkillsByCategory } from "@/features/toolbox/utils/group-skills";
import { skillCategories } from "@/data/skills";

export function ToolboxCatalog() {
  const grouped = groupSkillsByCategory();

  return (
    <Section>
      <PageContainer className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="editorial-grid items-end border-b border-rule pb-10 md:pb-14">
            <div className="col-span-12 lg:col-span-7">
              <Overline className="mb-4 block">Instrumentarium</Overline>
              <Heading>Toolbox</Heading>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <Body className="text-sm leading-relaxed text-ink-muted">
                Skills organized as a catalog index — grouped by discipline,
                annotated where relevant, without the noise of logo grids.
              </Body>
            </div>
          </div>
        </Reveal>

        <Stagger className="mt-12 space-y-0 md:mt-16">
          {skillCategories.map((category, categoryIndex) => {
            const items = grouped[category];
            if (items.length === 0) return null;

            return (
              <StaggerItem key={category}>
                <div
                  className="editorial-grid border-t border-rule py-8 md:py-10"
                  style={{ marginTop: categoryIndex === 0 ? 0 : undefined }}
                >
                  <div className="col-span-12 md:col-span-3">
                    <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-accent">
                      § {category}
                    </span>
                  </div>
                  <div className="col-span-12 md:col-span-9">
                    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex flex-col border-l border-rule pl-4"
                        >
                          <span className="font-serif text-lg leading-snug">
                            {skill.name}
                          </span>
                          {skill.note ? (
                            <span className="mt-1 font-mono text-[0.6rem] tracking-wide text-ink-muted">
                              {skill.note}
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Rule className="mt-8" />
        <Reveal>
          <p className="mt-8 text-center font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted">
            Tools evolve — this index is revised quarterly
          </p>
        </Reveal>
      </PageContainer>
    </Section>
  );
}
