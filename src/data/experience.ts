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
      "Built two client sites end to end, and did interface design on three internal tools.",
    details: [
      "Developed jojopotato.ph, an Astro marketing site with a Leaflet branch locator and serverless contact and franchise forms",
      "Developed parasat.tv, a subscriber application platform with Maya online payments, magic-link staff authentication, and a verification admin panel",
      "UI/UX design only on the internal CRM, Veent WiFi Portal, and Event Scraper",
    ],
  },
  {
    id: "exp-edu-bscs",
    type: "education",
    title: "BS Computer Science",
    organization: "University of Science and Technology of Southern Philippines",
    period: "Present",
    location: "Cagayan de Oro",
    description:
      "Computer science coursework: web development, parallel and distributed computing, automata theory. LuckyBingo came out of the parallel computing unit, which is why it is built around locks and load tests rather than features.",
    details: ["Dean's Lister"],
  },
];
