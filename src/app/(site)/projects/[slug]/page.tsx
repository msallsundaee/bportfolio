import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout/site-shell";
import {
  CaseHead,
  CasePagination,
  ProjectFeature,
} from "@/features/projects/components/project-feature";
import { getProjectBySlug, projects } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: "Not found" };

  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function ProjectCasePage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  // Position among the entries that carry imagery, so the spread cycle stays
  // stable no matter which entry is opened directly.
  const imagePosition = projects
    .filter((p) => p.gallery.length > 0)
    .findIndex((p) => p.slug === project.slug);

  return (
    <SiteShell>
      <main>
        <CaseHead project={project} />
        <div className="mt-10 lg:mt-14">
          <ProjectFeature
            project={project}
            imagePosition={imagePosition === -1 ? 0 : imagePosition}
          />
        </div>
        <CasePagination project={project} />
      </main>
    </SiteShell>
  );
}
