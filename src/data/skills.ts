import type { Skill } from "@/types/skill";

export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "HTML", category: "Languages" },
  { name: "CSS", category: "Languages" },

  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Motion", category: "Frontend" },
  { name: "Accessibility (WCAG)", category: "Frontend" },

  { name: "Node.js", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "Server Actions", category: "Backend" },

  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "Prisma", category: "Database" },

  { name: "Git", category: "Tools" },
  { name: "Figma", category: "Tools" },
  { name: "Vercel", category: "Tools" },
  { name: "Docker", category: "Tools" },

  { name: "Typographic Systems", category: "Design" },
  { name: "Editorial Layout", category: "Design" },
  { name: "Design Systems", category: "Design" },
  { name: "Information Architecture", category: "Design" },

  { name: "Rust", category: "Currently Learning", note: "Systems programming" },
  { name: "WebGPU", category: "Currently Learning", note: "Generative graphics" },
  { name: "Local-first sync", category: "Currently Learning", note: "CRDTs & offline apps" },
];

export const skillCategories = [
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "Design",
  "Currently Learning",
] as const;
