import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { HomeCover } from "@/features/home/components/home-cover";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.introduction,
};

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeCover />
      </main>
    </SiteShell>
  );
}
