import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Bea Clarise Bacaling",
  title: "Bea Clarise Bacaling / Full Stack Web Developer",
  description:
    "Projects and notes from Bea Clarise Bacaling, a full stack web developer working mostly in TypeScript, Astro, Next.js, and Postgres.",
  url: "https://bportfolio.dev",
  locale: "en",
  role: "Full Stack Web Developer",
  tagline: "Full stack web work. Mostly TypeScript, Postgres, and the unglamorous parts in between.",
  deck: "I work across the stack: schema and queries at one end, layout and state at the other.",
  introduction:
    "On my own I take the whole thing: schema, API, interface, deployment. On a team I usually end up on UI/UX and the front end, which suits me, because the interface is where every decision made earlier finally has to make sense to somebody. Either way the projects that stay with me are the ones that got difficult in an interesting way: a webhook that can arrive twice, a room of players who all need the same number at the same moment, a marketing site whose only real constraint was that almost nothing should run at request time.",
  location: "Philippines",
  issue: "Vol. I",
  edition: "2026 Edition",
  primaryCta: { label: "Selected Work", href: "/projects" },
  secondaryCta: { label: "Read Profile", href: "/about" },
};
