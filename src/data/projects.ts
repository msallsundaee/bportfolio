import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "atlas-archive",
    index: 1,
    title: "Atlas Archive",
    subtitle: "A digital catalog for regional museum collections",
    summary:
      "Atlas Archive reimagines how small museums publish their collections — not as database dumps, but as curated reading experiences with scholarly metadata and public discovery.",
    problem:
      "Regional museums hold thousands of artifacts but lack the resources for custom digital publishing. Existing CMS platforms prioritize commerce templates over scholarly presentation.",
    solution:
      "A Next.js catalog system with MDX-driven object records, full-text search, and print-inspired layout templates that adapt across screen sizes without sacrificing hierarchy.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "MDX", "Tailwind CSS"],
    keyFeatures: [
      "Object records with provenance metadata",
      "Exhibition builder with drag-and-drop curation",
      "Full-text search with faceted filtering",
      "Print-ready PDF export for gallery guides",
    ],
    challenges: [
      "Balancing dense metadata with readable layouts",
      "Optimizing image delivery for high-resolution archival scans",
      "Designing a CMS workflow non-technical curators could adopt",
    ],
    lessonsLearned: [
      "Editorial templates should be constrained, not configurable — limits create consistency",
      "Curators think in spreads, not screens; design navigation accordingly",
    ],
    github: "https://github.com/blakemorrison/atlas-archive",
    liveDemo: "https://atlas-archive.demo",
    heroImage: "/images/hero-atlas.svg",
    gallery: ["/images/hero-atlas.svg", "/images/hero-folio.svg"],
    featured: true,
    year: "2025",
  },
  {
    slug: "meridian-journal",
    index: 2,
    title: "Meridian Journal",
    subtitle: "An independent publishing platform for long-form writing",
    summary:
      "Meridian Journal is a reading-first platform where essays breathe — generous margins, considered typography, and zero algorithmic noise.",
    problem:
      "Writers publishing independently face a false choice: minimalist platforms that strip personality, or bloated CMS tools that demand constant maintenance.",
    solution:
      "A static-first publishing engine with serif typography defaults, footnote support, and a single markdown file per essay. Deployed globally via edge caching.",
    techStack: ["Next.js", "React", "MDX", "Motion", "Vercel"],
    keyFeatures: [
      "Typographic scale derived from classical proportions",
      "Margin notes and sidenote support",
      "Reading progress with chapter markers",
      "Newsletter integration via API routes",
    ],
    challenges: [
      "Implementing sidenotes that reflow gracefully on mobile",
      "Achieving sub-second loads with heavy typographic assets",
      "Building an authoring flow simpler than a text editor",
    ],
    lessonsLearned: [
      "Readers notice rhythm before they notice features",
      "Static generation scales editorial ambition without scaling infrastructure",
    ],
    github: "https://github.com/blakemorrison/meridian-journal",
    heroImage: "/images/hero-meridian.svg",
    gallery: ["/images/hero-meridian.svg", "/images/hero-atlas.svg"],
    year: "2024",
  },
  {
    slug: "folio-studio",
    index: 3,
    title: "Folio Studio",
    subtitle: "A layout engine for exhibition catalogs",
    summary:
      "Folio Studio generates paginated catalog layouts from structured content — bridging the gap between web presentation and print production.",
    problem:
      "Design teams spend weeks manually composing exhibition catalogs in InDesign, then rebuild the same content for the web from scratch.",
    solution:
      "A shared content model that renders both interactive web spreads and export-ready print PDFs from a single source, with layout rules inspired by Swiss grid systems.",
    techStack: ["TypeScript", "React", "Puppeteer", "PostgreSQL", "Redis"],
    keyFeatures: [
      "Dual-output rendering pipeline (web + print)",
      "Grid-based layout composition API",
      "Version history for curatorial review",
      "Batch PDF generation with bleed marks",
    ],
    challenges: [
      "Matching print color profiles in headless browser rendering",
      "Designing a grid API flexible enough for varied exhibition sizes",
    ],
    lessonsLearned: [
      "Print and web are different media — don't force pixel parity, force content parity",
      "Layout engines need opinionated defaults; freedom comes from constraints",
    ],
    github: "https://github.com/blakemorrison/folio-studio",
    liveDemo: "https://folio-studio.demo",
    heroImage: "/images/hero-folio.svg",
    gallery: ["/images/hero-folio.svg", "/images/hero-meridian.svg"],
    year: "2024",
  },
];

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
