import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { AboutArticle } from "@/features/about/components/about-article";

export const metadata: Metadata = {
  title: "About",
  description: "Introduction, personal journey, and development philosophy.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <main>
        <AboutArticle />
      </main>
    </SiteShell>
  );
}
