import Image from "next/image";

import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import {
  Figure,
  PageContainer,
  PullQuote,
  Rule,
  Section,
} from "@/components/editorial";
import { Body, Heading, Label, Overline } from "@/components/typography";
import { aboutContent } from "@/data/about";

export function AboutArticle() {
  return (
    <Section>
      <PageContainer className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="editorial-grid">
            <div className="col-span-12 lg:col-span-8">
              <Overline className="mb-4 block">Introduction</Overline>
              <Heading className="mb-6">About the Author</Heading>
              <Label className="block text-ink-muted">
                A brief account of practice, influence, and intent
              </Label>
            </div>
          </div>
        </Reveal>

        <Rule className="my-10 md:my-14" />

        <div className="editorial-grid gap-y-12">
          <Reveal className="col-span-12 lg:col-span-7">
            <Body className="drop-cap max-w-prose text-lg leading-[1.85]">
              {aboutContent.biography}
            </Body>
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Figure caption={aboutContent.photoCaption}>
              <div className="relative aspect-[4/5] overflow-hidden border border-rule bg-secondary">
                <Image
                  src={aboutContent.photo}
                  alt="Portrait"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </Figure>
          </Reveal>
        </div>

        <Rule className="my-14 md:my-20" />

        <Reveal>
          <Overline className="mb-8 block">Personal Journey</Overline>
        </Reveal>

        <Stagger className="editorial-grid gap-y-10">
          {aboutContent.journey.map((entry) => (
            <StaggerItem
              key={entry.year}
              className="col-span-12 border-t border-rule pt-6 sm:col-span-6 lg:col-span-3"
            >
              <span className="font-mono text-sm tracking-widest text-accent">
                {entry.year}
              </span>
              <h3 className="mt-2 font-serif text-xl font-medium">
                {entry.title}
              </h3>
              <Body className="mt-3 text-sm">{entry.text}</Body>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="editorial-grid mt-16 gap-y-12 md:mt-24">
          <Reveal className="col-span-12 lg:col-span-5 lg:col-start-2">
            <PullQuote attribution="Development Philosophy">
              {aboutContent.philosophy}
            </PullQuote>
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-4 lg:col-start-8">
            <Overline className="mb-6 block">Current Interests</Overline>
            <ol className="space-y-4">
              {aboutContent.interests.map((interest, index) => (
                <li
                  key={interest}
                  className="flex gap-4 border-b border-rule pb-4 last:border-0"
                >
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-lg leading-snug">{interest}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </PageContainer>
    </Section>
  );
}
