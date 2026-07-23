import { Reveal } from "@/components/animations/reveal";
import { IssueMark, PageContainer, Rule, Section } from "@/components/editorial";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Body, Heading, Overline } from "@/components/typography";
import { Badge } from "@/components/ui/badge";
import { contactInfo } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const availabilityStyles = {
  open: "border-accent/30 bg-accent/5 text-accent",
  limited: "border-amber-600/30 bg-amber-600/5 text-amber-800",
  closed: "border-ink-muted/30 bg-muted text-ink-muted",
} as const;

const contactLinks = [
  { label: "Email", href: `mailto:${contactInfo.email}`, value: contactInfo.email },
  { label: "GitHub", href: contactInfo.github, external: true },
  { label: "LinkedIn", href: contactInfo.linkedin, external: true },
  { label: "Résumé", href: contactInfo.resume, external: true },
] as const;

export function ContactColophon() {
  const { availability } = contactInfo;

  return (
    <Section>
      <PageContainer className="py-16 md:py-24 lg:py-28">
        <div className="editorial-grid">
          <Reveal className="col-span-12 lg:col-span-5">
            <IssueMark issue={siteConfig.issue} edition={siteConfig.edition} />
            <Overline className="mt-8 mb-4 block">Colophon</Overline>
            <Heading className="mb-6">Contact</Heading>
            <Body className="max-w-md text-sm leading-relaxed text-ink-muted">
              For commissions, collaborations, or conversation — reach out
              directly. Responses typically within two business days.
            </Body>

            <div className="mt-8">
              <Badge
                variant="outline"
                className={cn(
                  "rounded-none px-3 py-1.5 font-mono text-[0.65rem] tracking-[0.15em] uppercase",
                  availabilityStyles[availability.status],
                )}
              >
                {availability.status === "open"
                  ? "Available"
                  : availability.status === "limited"
                    ? "Limited Availability"
                    : "Not Available"}
              </Badge>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
                {availability.message}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Rule className="mb-8 lg:hidden" />
            <dl className="space-y-0 divide-y divide-rule border-y border-rule">
              {contactLinks.map((link) => (
                <div
                  key={link.label}
                  className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-8"
                >
                  <dt className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted">
                    {link.label}
                  </dt>
                  <dd>
                    {"external" in link && link.external ? (
                      <EditorialLink href={link.href} variant="text" external>
                        {"value" in link ? link.value : link.label}
                      </EditorialLink>
                    ) : (
                      <a
                        href={link.href}
                        className="font-serif text-lg transition-colors hover:text-accent"
                      >
                        {"value" in link ? link.value : link.label}
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Rule className="mt-16 md:mt-24" />

        <Reveal delay={0.15}>
          <p className="mt-10 text-center font-serif text-xl italic text-ink-muted">
            &ldquo;Every good collaboration begins with a well-placed letter.&rdquo;
          </p>
        </Reveal>
      </PageContainer>
    </Section>
  );
}
