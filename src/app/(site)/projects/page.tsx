import type { Metadata } from "next";

import { PageContainer, Rule } from "@/components/editorial";
import { SiteShell } from "@/components/layout/site-shell";
import { projects } from "@/data/projects";
import {
  ProjectFeature,
  ProjectsMasthead,
  ProjectsTableOfContents,
} from "@/features/projects/components/project-feature";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected works documented as editorial feature stories.",
};

export default function ProjectsPage() {
  return (
    <SiteShell>
      <main>
        <PageContainer className="py-16 md:py-24 lg:py-28">
          <ProjectsMasthead />
          <ProjectsTableOfContents projects={projects} />

          <div className="space-y-20 md:space-y-32">
            {projects.map((project, index) => (
              <div key={project.slug}>
                <ProjectFeature project={project} />
                {index < projects.length - 1 ? (
                  <Rule className="mt-20 md:mt-32" />
                ) : null}
              </div>
            ))}
          </div>
        </PageContainer>
      </main>
    </SiteShell>
  );
}
