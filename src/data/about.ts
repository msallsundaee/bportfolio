import type { AboutContent } from "@/types/about";

/**
 * `biography` states only verified fact. `philosophy` and `interests` are
 * deliberately absent: they belong in Bea's own voice and will be added when
 * she writes them.
 */
export const aboutContent: AboutContent = {
  biography:
    "Bea Clarise Bacaling is a full stack web developer and a computer science undergraduate at the University of Science and Technology of Southern Philippines in Cagayan de Oro. At Veent Apps Inc. she built two client web properties end to end: jojopotato.ph, a marketing site for a Filipino fast-casual brand, and parasat.tv, a subscriber application platform handling online payments, document verification, and staff administration. Her independent and academic work spans a Spotify-backed music discovery app, a real-time multiplayer game built on WebSockets, a Django-powered food ordering platform, and a browser-based photo booth.",
  photo: "/images/portrait.jpg",
  photoCaption: "Bea Clarise Bacaling",
};
