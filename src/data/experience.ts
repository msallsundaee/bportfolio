import type { Experience } from "@/types/experience";

export const experience: Experience[] = [
  {
    id: "exp-intern-2023",
    type: "internship",
    title: "Engineering Intern",
    organization: "Atelier Digital Studio",
    period: "Jun 2023 — Aug 2023",
    location: "Portland, OR",
    description:
      "Contributed to accessibility audits and component library development for cultural institution clients.",
    details: [
      "Shipped WCAG 2.2 compliance tooling used across three client projects",
      "Built reusable data visualization components in React",
    ],
  },
  {
    id: "exp-edu-bs",
    type: "education",
    title: "B.S. Computer Science",
    organization: "Reed College",
    period: "2019 — 2023",
    location: "Portland, OR",
    description:
      "Focused on human-computer interaction, digital humanities, and systems programming.",
    details: [
      "Thesis: Typographic Systems in Responsive Web Design",
      "Teaching assistant for Introduction to Web Development",
    ],
  },
  {
    id: "exp-project-publication",
    type: "project",
    title: "Student Publication Platform",
    organization: "Independent — Reed College",
    period: "2021 — 2022",
    description:
      "Designed and built a publishing platform for the campus literary magazine, serving 200+ contributors.",
    details: [
      "Reduced editorial workflow time by 60% with structured submission forms",
      "Introduced print-inspired web layouts adopted for three subsequent issues",
    ],
  },
  {
    id: "exp-milestone-oss",
    type: "milestone",
    title: "First Open Source Contribution",
    organization: "MDX Community",
    period: "Mar 2022",
    description:
      "Merged a documentation improvement PR that became part of the official MDX guides.",
  },
  {
    id: "exp-milestone-freelance",
    type: "milestone",
    title: "Independent Practice Established",
    organization: "Self-employed",
    period: "Jan 2025",
    description:
      "Launched freelance practice specializing in editorial web design and full-stack development for creators and institutions.",
  },
];
