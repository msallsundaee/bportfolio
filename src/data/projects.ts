import type { Project } from "@/types/project";

/**
 * Every field here is drawn from a verifiable source: project READMEs, source
 * code, git history, or the live deployment. Fields that depend on Bea's own
 * account of the work (`problem`, `challenges`, `lessonsLearned`) are left
 * undefined until she supplies them, rather than being invented.
 */
export const projects: Project[] = [
  {
    slug: "jojo-potato",
    index: 1,
    title: "Jojo Potato",
    subtitle: "Marketing site for a Filipino flavored-fries brand",
    context: "Client work / Veent Apps Inc.",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    featured: true,
    summary:
      "A marketing site for Jojo Potato, a Filipino fast-casual brand known for their loaded fries. I built the whole thing on my own: every page, the branch locator, the contact and franchise forms, and the deployment. It's live now, running their actual site.",
    solution:
      "Built with Astro in mostly-static output. The menu, flavors, branches, franchising, about, and contact pages all render from a single content source of truth, so prices and branch listings are edited in one file. A single serverless route handles both the contact and franchise forms and sends mail through Resend.",
    techStack: [
      "Astro",
      "TypeScript",
      "Tailwind CSS v4",
      "Leaflet",
      "Resend",
      "Vercel",
    ],
    keyFeatures: [
      "Seven pre-rendered content pages with a single shared layout",
      "Content-driven architecture: menu, flavors, and branches edited from one data file",
      "Interactive branch locator built on Leaflet",
      "Contact and franchise enquiry forms handled by one serverless route",
      "Server-side email via Resend, keeping the API key off the client",
    ],
    github: "https://github.com/msallsundaee/Jojo-Potato",
    liveDemo: "https://jojopotato.ph",
    heroImage: "/projects/jojo-potato-cover.png",
    gallery: ["/projects/jojo-potato-full.png"],
  },
  {
    slug: "f1-collection",
    index: 2,
    title: "F1 Collection",
    subtitle: "A scroll-driven digital exhibition of Formula One cars",
    context: "Personal project",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "An immersive exhibition told through scroll, not pages. Chapter One is Ferrari: ten chapters, each a distinct scene, that walk the car nose to diffuser the way a visitor would walk around it in a museum. Built and designed solo, down to the chapter-by-chapter creative direction.",
    solution:
      "A Next.js site where every chapter is a scroll-pinned scene built with GSAP and ScrollTrigger, with Lenis handling smooth scroll on its own ticker so the two never fight over a frame. Each chapter has a prefers-reduced-motion branch that resolves to a composed still frame, so the piece has to hold up as ten still photographs, not just as an animation.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "ScrollTrigger",
      "Lenis",
      "React Three Fiber",
      "Three.js",
    ],
    keyFeatures: [
      "Ten scroll-pinned chapters, no layout repeated twice",
      "Custom easing and scrub tokens shared across every chapter",
      "A still-frame fallback for every chapter under reduced motion",
      "Per-team display typefaces for upcoming chapters (Mercedes, McLaren, Red Bull)",
      "Fully custom not-found, error, and loading states in the exhibition's own voice",
    ],
    github: "https://github.com/msallsundaee/f1-collection",
    liveDemo: "https://f1-collection.vercel.app",
    heroImage: "/projects/f1-collection-cover.png",
    gallery: ["/projects/f1-collection-cover.png"],
  },
  {
    slug: "hearmeout",
    index: 3,
    title: "HearMeOut",
    subtitle: "Swipe-based music discovery on top of Spotify",
    context: "Personal project",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "Swipe through tracks, keep the ones you like, and they get saved straight to your Spotify library. Spotify handles both the login and the music catalog, so I didn't have to build either. I built this solo, mostly because I wanted to see how far I could get leaning on someone else's platform for the hard parts.",
    solution:
      "A SvelteKit front end paired with a Payload CMS back end running on Next.js, wired together in Docker Compose. Spotify OAuth handles authentication and writes liked tracks back to the user's account.",
    techStack: [
      "SvelteKit",
      "Svelte 5",
      "TypeScript",
      "Payload CMS",
      "Next.js",
      "Tailwind CSS",
      "Spotify Web API",
      "Docker Compose",
      "Vitest",
      "Playwright",
    ],
    keyFeatures: [
      "Swipe-driven track discovery",
      "Spotify OAuth sign-in",
      "Liked tracks saved back to the user's Spotify library",
      "Category browsing and a saved-tracks view",
      "Integration and end-to-end test setup with Vitest and Playwright",
    ],
    github: "https://github.com/msallsundaee/HearMeOut",
    liveDemo: "https://hearme-out.vercel.app",
    heroImage: "/projects/hearmeout-photo.png",
    gallery: ["/projects/hearmeout-photo.png"],
  },
  {
    slug: "luckybingo",
    index: 4,
    title: "LuckyBingo",
    subtitle: "Real-time multiplayer bingo over WebSockets",
    context: "Team project / CS-QuadCore, four developers",
    role: "team",
    roleTitle: "UI/UX and front end",
    contribution:
      "I did the UI/UX and built the front end: the room view, the card, the called-number history, the win-pattern editor, the How to Play flow, and the mobile layout. The awkward part was state. Numbers arrive over a socket, players join partway through, and every client has to end up with the same view of the room without re-fetching everything on each message.",
    year: "2026",
    summary:
      "A multiplayer bingo game: a host opens a room, players join with a code, and numbers get called out live to everyone at once. Built with three other students for a parallel computing course. My part was UI/UX and the front end.",
    solution:
      "A Next.js front end over a FastAPI back end communicating by WebSocket. Room state is guarded by per-room locks so concurrent joins and number calls stay consistent, and the team measured throughput under load with a k6 test suite covering single- and multi-room scenarios.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "WebSockets",
      "k6",
    ],
    keyFeatures: [
      "Room creation and join-by-code",
      "Live number calling pushed to every player at once",
      "Editable win patterns, locked once the first number is called",
      "Called-number history with current and previous ball",
      "Quick chat between players in a room",
      "Per-room locking to keep concurrent room state consistent",
      "k6 load tests across single-room and multi-room scenarios",
    ],
    liveDemo: "https://lucky-bingo-frontend.vercel.app",
    heroImage: "/projects/luckybingo-photo.png",
    gallery: ["/projects/luckybingo-photo.png"],
  },
  {
    slug: "gitcook",
    index: 5,
    title: "GitCook",
    subtitle: "Food ordering platform with a Django REST backend",
    context: "Team project / two developers",
    role: "team",
    roleTitle: "UI/UX, front end, some back end",
    contribution:
      "I designed the interface and built most of the front end: product detail pages, search, category filtering, pagination, and the checkout confirmation step. I went into the Django side where I had to, including a pass over the auth flow, which was firing more queries than it needed to.",
    year: "2025-2026",
    summary:
      "An online food ordering site: browse by category, search, add to a cart or wishlist, check out, track your order. Built with another developer over a long stretch of time. I handled the interface and most of the front end, and worked on the backend when I needed to.",
    solution:
      "A React and Vite front end using TanStack Query for server state and Zustand for client state, talking to a Django REST Framework API. Authentication is JWT-based; product imagery is served from Cloudinary.",
    techStack: [
      "React",
      "Vite",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "JWT",
      "Cloudinary",
    ],
    keyFeatures: [
      "Menu browsing with category filtering, search, and pagination",
      "Product detail pages with ratings and reviews",
      "Cart, wishlist, and order history",
      "Checkout with a payment confirmation flow",
      "JWT authentication with account management",
      "Cloudinary-backed media storage",
    ],
    liveDemo: "https://git-cook.vercel.app",
    heroImage: "/projects/gitcook-photo.png",
    gallery: ["/projects/gitcook-photo.png"],
  },
  {
    slug: "snappbooth",
    index: 6,
    title: "SnappBooth",
    subtitle: "A photo booth that runs entirely in the browser",
    context: "Personal project",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "A photo booth that runs entirely in your browser, nothing to install. Turn on your camera, pick a filter, take a single shot or a three-photo strip. I built this alone, mostly to see how much of a real photo booth I could pull off with nothing but the browser.",
    solution:
      "Camera access through getUserMedia, with filters and strip composition done on a Canvas 2D context and exported with toDataURL. Captures persist locally in IndexedDB so a session gallery survives a reload.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Canvas 2D",
      "MediaDevices API",
      "IndexedDB",
      "Supabase",
    ],
    keyFeatures: [
      "Live webcam preview with real-time filter selection",
      "Twelve filters, including black and white, sepia, noir, and vintage",
      "Single-shot and three-frame film strip modes",
      "Decorative strip frames composited on canvas",
      "Session gallery persisted in IndexedDB",
      "Download to device or copy to clipboard",
    ],
    github: "https://github.com/msallsundaee/SnappBooth",
    liveDemo: "https://snapp-booth.vercel.app",
    heroImage: "/projects/snappbooth-cover.png",
    gallery: ["/projects/snappbooth-full.png"],
  },
  {
    slug: "geoexplore",
    index: 7,
    title: "GeoExplore",
    subtitle: "A country information browser built on the REST Countries API",
    context: "Team project",
    role: "team",
    roleTitle: "Frontend developer",
    contribution:
      "I was the frontend developer: the search and filter interface, the endpoint query tool, and the dark mode toggle.",
    year: "2026",
    summary:
      "Browse and search countries by name, language, or region, sort the list by population, and query REST Countries API endpoints directly from the interface. Built with a team; I worked on the front end.",
    solution:
      "A Next.js app with a component library built on Radix UI and Tailwind CSS, calling the REST Countries API directly from the client. Filtering and sorting run against the fetched country list, and a separate endpoint search panel lets you run a raw query against a chosen REST Countries endpoint and see the result.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS v4", "Radix UI", "Vitest"],
    keyFeatures: [
      "Search and filter countries by name, language, and region",
      "Sort the country list by population",
      "Direct REST Countries endpoint query tool",
      "Dark mode",
    ],
    liveDemo: "https://geo-explore-eight.vercel.app",
    heroImage: "/projects/geoexplore-cover.png",
    gallery: ["/projects/geoexplore-cover.png"],
  },
  {
    slug: "lens",
    index: 8,
    title: "LENS",
    subtitle: "Automated ID scanning system for library entry logging",
    context: "Team project",
    role: "team",
    roleTitle: "Frontend developer",
    contribution:
      "I was the frontend developer, building the sign-in flow and the interface staff use to review and export entry records.",
    year: "2025-2026",
    summary:
      "The Library Entry Notation System (LENS) scans student and faculty IDs to record library entries automatically, replacing a manual logbook at USTP-CDO. Staff can review the day's entries and export them from an admin view. Built with a team; I worked on the front end.",
    solution:
      "A React and Vite front end using TanStack Query for server state and React Router for navigation, talking to a separate backend that handles the ID scanning and record storage.",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "React Router",
      "Tailwind CSS",
      "Radix UI",
    ],
    keyFeatures: [
      "ID scan sign-in for students and faculty",
      "Daily entry records view for library staff",
      "Export of entry records",
    ],
    liveDemo: "https://im-library-frontend.vercel.app",
    heroImage: "/projects/lens-cover.png",
    gallery: ["/projects/lens-cover.png"],
  },
  {
    slug: "triviaw-russianroulette",
    index: 9,
    title: "TriviaW / Russian Roulette",
    subtitle: "A trivia quiz game with a Russian roulette risk mechanic",
    context: "Team project",
    role: "team",
    roleTitle: "Frontend developer",
    contribution:
      "I worked on the front end: the game's screens and interface.",
    year: "2025",
    summary:
      "Pick a topic, answer trivia questions, and a wrong answer pulls the trigger. Players can add and edit their own question sets on top of the built-in topics. Built with a team; I worked on the front end.",
    solution:
      "A libGDX game targeting desktop, Android, iOS, and web from one Java codebase, with separate screens for topic choice, gameplay, question editing, and win or lose states.",
    techStack: ["Java", "libGDX"],
    keyFeatures: [
      "Topic selection across built-in trivia categories",
      "Custom question sets, added and edited by the player",
      "Win and lose screens with animation and music",
      "Cross-platform: desktop, Android, iOS, and web",
    ],
    heroImage: "/projects/triviaw-cover.png",
    gallery: [],
  },
];

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
