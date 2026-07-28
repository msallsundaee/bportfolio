import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { ProjectIndex } from "@/features/projects/components/project-index";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Six projects documented with their verified stack, scope, and contribution.",
};

export default function ProjectsPage() {
  return (
    <SiteShell>
      <main className="pb-8">
        <ProjectIndex />
      </main>
    </SiteShell>
  );
}
