import type { Skill } from "@/types/skill";

/**
 * Every entry below is a technology Bea has actually shipped with, verified
 * against the source of her projects, not an aspirational list.
 */
export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "HTML", category: "Languages" },
  { name: "CSS", category: "Languages" },

  { name: "React", category: "Frontend", note: "GitCook, LuckyBingo" },
  { name: "Next.js", category: "Frontend", note: "LuckyBingo, SnappBooth" },
  { name: "Astro", category: "Frontend", note: "Jojo Potato, Parasat HD" },
  { name: "SvelteKit", category: "Frontend", note: "HearMeOut" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "TanStack Query", category: "Frontend" },
  { name: "Zustand", category: "Frontend" },
  { name: "Radix UI", category: "Frontend" },

  { name: "Django", category: "Backend", note: "GitCook" },
  { name: "Django REST Framework", category: "Backend" },
  { name: "FastAPI", category: "Backend", note: "LuckyBingo" },
  { name: "Payload CMS", category: "Backend", note: "HearMeOut" },
  { name: "WebSockets", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "Better Auth", category: "Backend" },
  { name: "JWT authentication", category: "Backend" },

  { name: "PostgreSQL", category: "Database" },
  { name: "Drizzle ORM", category: "Database" },
  { name: "Supabase", category: "Database" },
  { name: "SQLite", category: "Database" },

  { name: "Git & GitHub", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "GitHub Actions", category: "Tools" },
  { name: "Vercel", category: "Tools" },
  { name: "Playwright", category: "Tools" },
  { name: "Vitest", category: "Tools" },
  { name: "k6", category: "Tools", note: "Load testing" },
  { name: "Cloudinary", category: "Tools" },
  { name: "Resend", category: "Tools" },

  { name: "UI/UX Design", category: "Design" },
  { name: "Graphic Design", category: "Design" },
  { name: "Technical Documentation", category: "Design" },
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
