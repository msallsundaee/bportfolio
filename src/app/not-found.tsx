import { PageContainer } from "@/components/editorial";
import { SiteShell } from "@/components/layout/site-shell";
import { Heading } from "@/components/typography";

export default function NotFound() {
  return (
    <SiteShell>
      <main>
        <PageContainer className="flex min-h-[50vh] flex-col items-center justify-center py-24 text-center">
          <p className="mb-4 font-mono text-[0.65rem] tracking-[0.3em] uppercase text-ink-muted">
            Errata
          </p>
          <Heading className="mb-4">Page Not Found</Heading>
          <p className="max-w-md font-serif text-ink-muted">
            The requested folio could not be located in this edition.
          </p>
        </PageContainer>
      </main>
    </SiteShell>
  );
}
