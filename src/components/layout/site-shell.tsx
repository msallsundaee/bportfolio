import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SideRail } from "@/components/layout/side-rail";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SideRail />
      <SiteHeader />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </>
  );
}
