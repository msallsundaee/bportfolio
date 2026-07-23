import type { AboutContent } from "@/types/about";

export const aboutContent: AboutContent = {
  biography:
    "Blake Morrison is a full-stack developer who treats every interface as a page in a larger publication. Raised on library stacks and late-night coding sessions, Blake learned early that clarity of form and clarity of function are the same discipline.",
  journey: [
    {
      year: "2019",
      title: "First lines of code",
      text: "Discovered programming through digital humanities coursework, translating archival manuscripts into structured data.",
    },
    {
      year: "2021",
      title: "Design meets engineering",
      text: "Led a student publication's web redesign — the moment typography and React became inseparable in practice.",
    },
    {
      year: "2023",
      title: "Industry apprenticeship",
      text: "Joined a product studio as an engineering intern, shipping accessible dashboards for cultural institutions.",
    },
    {
      year: "2025",
      title: "Independent practice",
      text: "Now building bespoke digital experiences — portfolios, catalogs, and tools — with editorial rigor.",
    },
  ],
  philosophy:
    "Software should reward attention. I believe the best interfaces borrow from centuries of print tradition: hierarchy, rhythm, restraint, and respect for the reader's time.",
  interests: [
    "Renaissance typographic systems",
    "Museum digital archives",
    "Local-first applications",
    "Generative layout studies",
    "Long-form technical writing",
  ],
  photo: "/images/portrait.svg",
  photoCaption: "Portrait study, studio archive — 2025",
};
