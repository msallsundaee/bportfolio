import { PageContainer, Rule } from "@/components/editorial";
import { SiteShell } from "@/components/layout/site-shell";
import { EditorialLink } from "@/components/shared/editorial-link";
import { Deck, Meta, Nameplate } from "@/components/typography";

export default function NotFound() {
  return (
    <SiteShell>
      <main>
        <PageContainer className="flex min-h-[62vh] flex-col justify-center py-20">
          <Meta className="text-accent">Errata</Meta>
          <Nameplate className="mt-4 text-ink">404</Nameplate>
          <Rule weight="thick" className="mt-6" />
          <Deck className="mt-6 max-w-[42ch]">
            This page is not part of the present edition.
          </Deck>
          <div className="mt-8">
            <EditorialLink href="/" variant="primary">
              Front page
            </EditorialLink>
          </div>
        </PageContainer>
      </main>
    </SiteShell>
  );
}
