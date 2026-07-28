import Image from "next/image";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import { PageContainer, Section } from "@/components/editorial";
import { Caption, Deck, Headline, Meta } from "@/components/typography";
import { groupSkillsByCategory } from "@/features/toolbox/utils/group-skills";
import { skillCategories, skills } from "@/data/skills";

/**
 * THE INDEX
 *
 * A back-of-book index, not a logo wall and not a row of proficiency bars.
 * Category hangs in the margin, entries set in a dense multi-column list, and
 * the annotation naming where a tool was actually used sits beneath it.
 */
export function ToolboxCatalog() {
  const grouped = groupSkillsByCategory();
  const populated = skillCategories.filter((c) => grouped[c].length > 0);

  return (
    <>
      <Section aria-label="Toolbox masthead">
        <PageContainer className="pt-8 lg:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
            <Meta className="text-ink">The index</Meta>
            <Meta>{skills.length} entries</Meta>
          </div>

          <div className="press-grid mt-8 items-end gap-y-6">
            <Headline as="h1" className="col-span-12 text-ink lg:col-span-5">
              <Masked>Toolbox</Masked>
            </Headline>

            <Deck className="col-span-12 max-w-[46ch] lg:col-span-6 lg:col-start-7">
              Things I have shipped something with. Where a project is named,
              that is where I used it.
            </Deck>
          </div>
        </PageContainer>
      </Section>

      <Section className="mt-12 lg:mt-16">
        <PageContainer>
          <DrawRule weight="thick" />

          {populated.map((category) => (
            <div key={category} className="press-grid border-b border-rule py-8 lg:py-10">
              <Reveal className="col-span-12 lg:col-span-3">
                <h2 className="display-tight text-[1.35rem] text-ink">
                  {category}
                </h2>
                <Meta className="mt-1.5 block text-ink-faint">
                  {String(grouped[category].length).padStart(2, "0")}
                </Meta>
              </Reveal>

              <Reveal delay={0.05} className="col-span-12 lg:col-span-8 lg:col-start-5 lg:col-rule">
                <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
                  {grouped[category].map((skill) => (
                    <li
                      key={skill.name}
                      className="border-t border-rule py-2.5 first:border-t-0 sm:first:border-t sm:[&:nth-child(-n+2)]:border-t-0 xl:[&:nth-child(-n+3)]:border-t-0"
                    >
                      <span className="block font-[family-name:var(--font-text)] text-[1.02rem] leading-snug text-ink">
                        {skill.name}
                      </span>
                      {skill.note ? (
                        <span className="mt-0.5 block font-[family-name:var(--font-text)] text-[0.62rem] tracking-[0.06em] text-ink-faint">
                          {skill.note}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </PageContainer>
      </Section>

      <Section aria-label="Plate" className="mt-14 lg:mt-20">
        <div className="bleed border-y border-rule">
          <div className="relative h-[32vh] min-h-[200px] w-full lg:h-[42vh]">
            <Image
              src="/editorial/duomo.jpg"
              alt="Florence Cathedral and its bell tower, photographed c. 1860"
              fill
              sizes="100vw"
              className="plate object-cover"
            />
          </div>
        </div>
        <PageContainer className="mt-2.5 mb-4">
          <Caption>Florence Cathedral, c. 1860. Public domain.</Caption>
        </PageContainer>
      </Section>
    </>
  );
}
