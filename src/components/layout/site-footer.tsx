import { IssueMark, PageContainer, Rule } from "@/components/editorial";
import { MainNav } from "@/components/navigation/main-nav";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-rule">
      <PageContainer className="py-12 md:py-16">
        <div className="editorial-grid items-start gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <IssueMark issue={siteConfig.issue} edition={siteConfig.edition} />
            <p className="mt-4 max-w-xs font-serif text-sm leading-relaxed text-ink-muted">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-7">
            <p className="mb-4 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted">
              Index
            </p>
            <MainNav className="flex-col gap-3!" />
          </div>

          <div className="col-span-12 md:col-span-2 md:col-start-11">
            <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-muted">
              © {new Date().getFullYear()}
            </p>
            <p className="mt-2 font-mono text-[0.65rem] text-ink-muted">
              {siteConfig.name}
            </p>
          </div>
        </div>

        <Rule className="mt-12" />

        <p className="mt-6 text-center font-mono text-[0.6rem] tracking-[0.3em] uppercase text-ink-muted/70">
          Set in Cormorant Garamond & JetBrains Mono
        </p>
      </PageContainer>
    </footer>
  );
}
