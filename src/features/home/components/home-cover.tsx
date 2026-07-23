import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/animations/reveal";
import {
  IssueMark,
  Ornament,
  PageContainer,
  Rule,
  Section,
} from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Display, Lead, Overline } from "@/components/typography";
import { getFeaturedProject } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function HomeCover() {
  const featured = getFeaturedProject();

  return (
    <Section className="min-h-[calc(100vh-4.5rem)] border-b border-rule">
      <PageContainer className="flex min-h-[calc(100vh-4.5rem)] flex-col py-10 md:py-16 lg:py-20">
        <div className="editorial-grid flex-1">
          <div className="col-span-12 flex flex-col justify-between lg:col-span-3">
            <IssueMark issue={siteConfig.issue} edition={siteConfig.edition} />
            <Overline className="mt-auto hidden lg:block">
              Cover Story — No. {String(featured.index).padStart(2, "0")}
            </Overline>
          </div>

          <div className="col-span-12 flex flex-col justify-center lg:col-span-9 lg:col-start-4">
            <Reveal>
              <Overline className="mb-6 block">{siteConfig.role}</Overline>
            </Reveal>
            <Reveal delay={0.1}>
              <Display className="mb-8">{siteConfig.name}</Display>
            </Reveal>
            <Reveal delay={0.2}>
              <Lead className="max-w-2xl">{siteConfig.introduction}</Lead>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <EditorialLink href={siteConfig.primaryCta.href} variant="primary">
                  {siteConfig.primaryCta.label}
                </EditorialLink>
                <EditorialLink
                  href={siteConfig.secondaryCta.href}
                  variant="secondary"
                >
                  {siteConfig.secondaryCta.label}
                </EditorialLink>
              </div>
            </Reveal>
          </div>
        </div>

        <Rule className="my-10 md:my-14" />

        <Reveal delay={0.15}>
          <div className="editorial-grid items-end gap-y-8">
            <div className="col-span-12 lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <Ornament />
                <Overline>Featured Work</Overline>
              </div>
              <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-ink-muted">
                {featured.subtitle}
              </p>
              <EditorialLink
                href="/projects"
                variant="text"
                className="mt-6 inline-flex"
              >
                Read the full feature
              </EditorialLink>
            </div>

            <Link
              href="/projects"
              className="group relative col-span-12 aspect-[16/10] overflow-hidden border border-rule bg-secondary lg:col-span-6 lg:col-start-7"
            >
              <Image
                src={featured.heroImage}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/50 to-transparent p-5">
                <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-paper/90">
                  {featured.year} — Plate {String(featured.index).padStart(2, "0")}
                </span>
              </div>
            </Link>
          </div>
        </Reveal>
      </PageContainer>
    </Section>
  );
}
