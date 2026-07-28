import Image from "next/image";

import { DrawRule, Masked, Reveal } from "@/components/animations/reveal";
import { PageContainer, Rule, Section } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Caption, Deck, Meta, Nameplate } from "@/components/typography";
import { contactInfo } from "@/data/contact";
import { photoCredits } from "@/data/credits";
import { siteConfig } from "@/data/site";

const availabilityCopy = {
  open: "Available",
  limited: "Limited availability",
  closed: "Not currently available",
} as const;

/**
 * THE COLOPHON
 *
 * The back page. Availability stated plainly, the addresses set as a ruled
 * list, and the production notes printed underneath the way a magazine
 * records its own making.
 */
export function ContactColophon() {
  const { availability } = contactInfo;

  const addresses = [
    { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}`, external: false },
    { label: "GitHub", value: "github.com/msallsundaee", href: contactInfo.github, external: true },
    ...(contactInfo.linkedin
      ? [{ label: "LinkedIn", value: contactInfo.linkedin.replace(/^https?:\/\//, ""), href: contactInfo.linkedin, external: true }]
      : []),
    ...(contactInfo.resume
      ? [{ label: "Résumé", value: "Download PDF", href: contactInfo.resume, external: true }]
      : []),
  ];

  return (
    <>
      <Section aria-label="Contact">
        <PageContainer className="pt-8 lg:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-rule py-2.5">
            <Meta className="text-ink">Colophon</Meta>
            <Meta>{siteConfig.location}</Meta>
          </div>

          <Nameplate as="h1" className="mt-10 text-ink">
            <Masked>Get in</Masked>
            <Masked delay={0.08} className="text-accent">
              touch
            </Masked>
          </Nameplate>

          <DrawRule weight="thick" className="mt-8" />

          <div className="press-grid mt-8 gap-y-12">
            {/* Availability */}
            <Reveal className="col-span-12 lg:col-span-5">
              <div className="flex items-baseline gap-3">
                <span className="h-[3px] w-8 shrink-0 bg-accent" aria-hidden />
                <Meta className="text-ink">
                  {availabilityCopy[availability.status]}
                </Meta>
              </div>
              <Deck className="mt-4 max-w-[36ch] text-ink">
                {availability.message}
              </Deck>

              <div className="mt-8">
                <EditorialLink href={`mailto:${contactInfo.email}`} variant="primary">
                  Send an email
                </EditorialLink>
              </div>
            </Reveal>

            {/* Addresses */}
            <Reveal delay={0.08} className="col-span-12 lg:col-span-6 lg:col-start-7 lg:col-rule">
              <dl>
                {addresses.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 border-t border-rule py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-6"
                  >
                    <Meta as="dt" className="text-ink-faint">
                      {row.label}
                    </Meta>
                    <dd>
                      <a
                        href={row.href}
                        {...(row.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="font-[family-name:var(--font-text)] text-[1.05rem] break-all text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {row.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </PageContainer>
      </Section>

      {/* Plate */}
      <Section aria-label="Plate" className="mt-14 lg:mt-20">
        <div className="bleed border-y border-rule">
          <div className="relative h-[34vh] min-h-[220px] w-full lg:h-[46vh]">
            <Image
              src="/editorial/louvre.jpg"
              alt="The south facade of the Richelieu Wing at the Louvre, Paris"
              fill
              sizes="100vw"
              className="plate object-cover"
            />
          </div>
        </div>
        <PageContainer className="mt-2.5">
          <Caption>The Louvre, Paris. Public domain.</Caption>
        </PageContainer>
      </Section>

      {/* Production notes */}
      <Section className="mt-14 mb-4 lg:mt-20">
        <PageContainer>
          <Meta className="block text-ink">Production notes</Meta>
          <Rule className="mt-3" />

          <div className="press-grid mt-6 gap-y-8">
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <Meta className="block text-ink-faint">Typefaces</Meta>
              <p className="mt-2 font-[family-name:var(--font-text)] text-[0.95rem] leading-relaxed text-ink">
                Playfair Display for headlines, EB Garamond for text and small
                capitals.
              </p>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <Meta className="block text-ink-faint">Built with</Meta>
              <p className="mt-2 font-[family-name:var(--font-text)] text-[0.95rem] leading-relaxed text-ink">
                Next.js, TypeScript, Tailwind CSS, and Motion.
              </p>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <Meta className="block text-ink-faint">Photography</Meta>
              <ul className="mt-2">
                {photoCredits.map((credit) => (
                  <li key={credit.file} className="border-t border-rule py-2">
                    <a
                      href={credit.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[family-name:var(--font-text)] text-[0.68rem] text-ink-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      {credit.caption}, {credit.provider}
                    </a>
                  </li>
                ))}
              </ul>
              <Caption className="mt-3">
                All photographs are public domain (CC0), sourced via Openverse.
                Project images are the author&rsquo;s own.
              </Caption>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
