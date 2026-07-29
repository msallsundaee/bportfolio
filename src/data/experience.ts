import type { Experience } from "@/types/experience";

/**
 * Sourced from Bea directly and from her pre-internship résumé. Roles are
 * stated at the scope she actually held: engineering on Jojo Potato and
 * Parasat, UI/UX design only on the CRM, WiFi Portal, and Event Scraper.
 */
export const experience: Experience[] = [
  {
    id: "exp-veent-2026",
    type: "work",
    title: "Web Developer",
    organization: "Veent Apps Inc.",
    period: "Jun 2026 - Jul 2026",
    description:
      "Contributed to both client-facing websites and internal products, working across frontend development, UI/UX design, and full-stack implementation. My work ranged from building responsive marketing websites to developing subscriber platforms with online payments, while also designing interfaces for internal business tools.",
    details: [
      "Developed jojopotato.ph, an Astro marketing site with a Leaflet branch locator and serverless contact and franchise forms",
      "Developed parasat.tv, a subscriber application platform with Maya online payments, magic-link staff authentication, and a verification admin panel",
      "UI/UX design only on the internal CRM, Veent WiFi Portal, and Event Scraper",
    ],
  },
  {
    id: "exp-edu-bscs",
    type: "education",
    title: "Bachelor of Science in Computer Science",
    organization: "University of Science and Technology of Southern Philippines",
    period: "2023 - Present",
    location: "Philippines",
    description:
      "Built a strong foundation in software engineering, algorithms, databases, and modern web development while developing projects that emphasized problem-solving, collaboration, and real-world application. University projects became opportunities to explore system design, performance, and creating software beyond the classroom.",
    details: ["Achieved Level 2 in the Test of Practical Competency in ICT (TOPCIT), demonstrating practical knowledge in software development, problem-solving, and information technology fundamentals. "],
  },
    {
    id: "exp-edu-it",
    type: "education",
    title: "Information Technology - Programming",
    organization: "PHINMA - Cagayan de Oro College",
    period: "2021 - 2023",
    location: "Philippines",
    description:
      "Developed the fundamentals of programming, problem-solving, and software development while discovering an interest in building web applications. This was where my journey into technology began and where I first explored turning ideas into working software.",
    details: [],
  },
];
