import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { ExperienceTimeline } from "@/features/experience/components/experience-timeline";

export const metadata: Metadata = {
  title: "Experience",
  description: "An editorial timeline of internships, education, and milestones.",
};

export default function ExperiencePage() {
  return (
    <SiteShell>
      <main>
        <ExperienceTimeline />
      </main>
    </SiteShell>
  );
}
