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
      "A fast-casual Filipino brand known for flavored fries, featuring multiple physical branches across Mindanao. The marketing website serves to showcase their menu, highlight seasonal flavors, and support regional franchise growth.",
    contribution:
      "Built the entire site from design to production: implemented the responsive Astro layout, integrated an interactive Leaflet branch locator, and built a serverless form handler for customer and franchise inquiries.",
    solution:
      "Structured as a content-driven Astro site where menus, pricing, and branch locations are managed in a single data source. Form submissions are processed by an isolated serverless API route communicating with Resend, ensuring API credentials remain securely off the client.",
    techStack: [
      "Astro",
      "TypeScript",
      "Tailwind CSS v4",
      "Leaflet",
      "Resend",
      "Vercel",
    ],
    keyFeatures: [
      "Seven pre-rendered content pages with a shared editorial layout",
      "Centralized content architecture for updating branches and menu pricing",
      "Interactive branch locator built on Leaflet with custom map markers",
      "Serverless contact and franchise inquiry processing",
      "Server-side email dispatch via Resend",
    ],
    github: "https://github.com/msallsundaee/Jojo-Potato",
    liveDemo: "https://jojopotato.ph",
    heroImage: "/projects/jojo-potato-cover.png",
    gallery: ["/projects/jojo-potato-full.png"],
  },
  {
    slug: "parasat-hd",
    index: 2,
    title: "Parasat HD",
    subtitle: "Subscriber application platform with online payments",
    context: "Client work / Veent Apps Inc.",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "A subscriber onboarding and payment platform for Parasat HD, a regional cable TV and fiber internet provider in the Philippines.",
    contribution:
      "Developed the platform end-to-end: created the public subscription application flow, integrated Maya digital checkout with automated webhook verification, and built the staff admin portal for reviewing applications and managing installations.",
    solution:
      "Architected with Astro in SSR mode over PostgreSQL using Drizzle ORM. Staff authenticate via self-hosted Better Auth with passwordless magic links. Customer documents and proof of payment are stored in private Vercel Blob storage and accessed exclusively through server-gated proxy routes. Deployed as Docker containers with automated schema migrations on push.",
    techStack: [
      "Astro (SSR)",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Maya Checkout",
      "Vercel Blob",
      "Resend",
      "Docker",
      "GitHub Actions",
      "Zod",
    ],
    keyFeatures: [
      "Multi-step online subscription flow with document upload and referral tracking",
      "Maya Checkout integration with signed, expiring payment links and IP-allowlisted webhooks",
      "Internal staff back-office for application verification and installation scheduling",
      "Passwordless magic-link authentication with no third-party cloud dashboard",
      "Postgres triggers and procedures for application numbering and payment gating",
      "Automated Docker deployment pipeline with pre-restart migrations",
    ],
    liveDemo: "https://parasat.tv",
    heroImage: "/brand/parasat-logo.jpg",
    gallery: [],
  },
  {
    slug: "f1-collection",
    index: 3,
    title: "F1 Collection",
    subtitle: "A scroll-driven digital exhibition of Formula One cars",
    context: "Personal project",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "A digital exhibition that explores Formula One cars through scroll-driven scenes, guiding visitors through aerodynamic components from nose to diffuser.",
    contribution:
      "Handled the concept, design, and full frontend engineering: programmed custom GSAP ScrollTrigger timelines, configured Lenis smooth-scroll physics, integrated 3D scenes, and crafted accessible static still-frame fallbacks for reduced-motion preferences.",
    solution:
      "A Next.js application where each chapter represents a scroll-pinned scene driven by GSAP and ScrollTrigger, synchronized with Lenis on a unified requestAnimationFrame ticker to prevent frame tearing. 3D elements are rendered with Three.js and React Three Fiber.",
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
      "Ten scroll-pinned exhibition chapters, each with a distinct layout",
      "Scrubbed timeline animations synchronized with Lenis smooth scroll",
      "Composed still-frame fallbacks under prefers-reduced-motion",
      "Interactive 3D vehicle exploration",
      "Thematic loading, error, and chapter navigation states",
    ],
    github: "https://github.com/msallsundaee/f1-collection",
    liveDemo: "https://f1-collection.vercel.app",
    heroImage: "/projects/f1-collection-cover.png",
    gallery: ["/projects/f1-collection-cover.png"],
  },
  {
    slug: "hearmeout",
    index: 4,
    title: "HearMeOut",
    subtitle: "Swipe-based music discovery on top of Spotify",
    context: "Personal project",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "A music discovery web app built around quick audio sampling, enabling users to preview songs and instantly save tracks they enjoy to their personal music library.",
    contribution:
      "Designed and built the full application: implemented the touch swipe-card interaction in SvelteKit, integrated Spotify OAuth authentication, and connected backend synchronization to save liked songs directly to the user's Spotify account.",
    solution:
      "A Svelte 5 and SvelteKit frontend communicating with a Next.js and Payload CMS backend orchestrated via Docker Compose. Spotify OAuth handles user sign-in and writes saved tracks directly back to Spotify's API without requiring local media storage.",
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
      "Gesture-driven swipe cards for rapid track discovery",
      "Spotify OAuth authentication and playlist synchronization",
      "Category browsing and saved-tracks library view",
      "Integration and end-to-end test suite using Vitest and Playwright",
      "Docker Compose environment orchestrating frontend and CMS",
    ],
    github: "https://github.com/msallsundaee/HearMeOut",
    liveDemo: "https://hearme-out.vercel.app",
    heroImage: "/projects/hearmeout-photo.png",
    gallery: ["/projects/hearmeout-photo.png"],
  },
  {
    slug: "luckybingo",
    index: 5,
    title: "LuckyBingo",
    subtitle: "Real-time multiplayer bingo over WebSockets",
    context: "Team project / CS-QuadCore, four developers",
    role: "team",
    roleTitle: "UI/UX and front end",
    contribution:
      "Led the UI/UX design and built the front end: created the game room, interactive bingo card, live ball-draw tracker, custom win-pattern builder, and mobile layout. Implemented client-side WebSocket state management to keep all players synchronized without re-fetching on each event.",
    year: "2026",
    summary:
      "A multiplayer web game where a host creates a virtual room, players join by code, and called numbers are synchronized live to all participants in real time.",
    solution:
      "A Next.js front end over a FastAPI Python backend communicating over persistent WebSockets. Server state is guarded by per-room locks so concurrent joins and number draws stay consistent, verified under load with a k6 test suite covering single- and multi-room scenarios.",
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
      "Room creation and instant join by code",
      "Live number calling broadcast simultaneously over WebSockets",
      "Editable win-pattern builder locked on round start",
      "Called-number history with current and previous ball indicators",
      "In-room player quick chat",
      "Per-room locking to maintain concurrent state integrity",
      "k6 load tests across single-room and multi-room scenarios",
    ],
    liveDemo: "https://lucky-bingo-frontend.vercel.app",
    heroImage: "/projects/luckybingo-photo.png",
    gallery: ["/projects/luckybingo-photo.png"],
  },
  {
    slug: "gitcook",
    index: 6,
    title: "GitCook",
    subtitle: "Food ordering platform with a Django REST backend",
    context: "Team project / two developers",
    role: "team",
    roleTitle: "UI/UX, front end, some back end",
    contribution:
      "Designed the user interface and built the frontend application: product detail pages, search, category filtering, pagination, cart and wishlist state, and checkout confirmation. Also contributed to the Django backend to optimize auth flows and query performance.",
    year: "2025-2026",
    summary:
      "An online food ordering platform where customers can browse dishes by category, search the menu, manage a cart or wishlist, and track orders through checkout.",
    solution:
      "A React and Vite frontend using TanStack Query for server cache management and Zustand for client state, connected to a Django REST Framework API. Authentication is JWT-based; product imagery is served and transformed through Cloudinary.",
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
      "Cart, wishlist, and past order tracking",
      "Checkout with payment confirmation workflow",
      "JWT authentication with account management",
      "Cloudinary-backed media storage and delivery",
    ],
    liveDemo: "https://git-cook.vercel.app",
    heroImage: "/projects/gitcook-photo.png",
    gallery: ["/projects/gitcook-photo.png"],
  },
  {
    slug: "snappbooth",
    index: 7,
    title: "SnappBooth",
    subtitle: "A photo booth that runs entirely in the browser",
    context: "Personal project",
    role: "solo",
    roleTitle: "Full stack, solo",
    year: "2026",
    summary:
      "A browser-based photobooth that allows users to capture photos, apply retro filters, and composite printable film strips directly on their device without installing software.",
    contribution:
      "Designed and built the application solo: engineered the real-time webcam feed with getUserMedia, programmed Canvas 2D image filter algorithms and strip compositing, and implemented local gallery storage using IndexedDB.",
    solution:
      "Direct camera streaming through the MediaDevices API, with real-time filters and strip composition executed on an offscreen Canvas 2D context and exported as data URLs. Captures persist locally in IndexedDB so session galleries survive page reloads.",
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
      "Twelve filters including black and white, sepia, noir, and vintage",
      "Single-shot and three-frame vertical film strip modes",
      "Decorative strip frames composited on canvas",
      "Session gallery persisted in IndexedDB",
      "Download to device or copy directly to clipboard",
    ],
    github: "https://github.com/msallsundaee/SnappBooth",
    liveDemo: "https://snapp-booth.vercel.app",
    heroImage: "/projects/snappbooth-cover.png",
    gallery: ["/projects/snappbooth-full.png"],
  },
  {
    slug: "geoexplore",
    index: 8,
    title: "GeoExplore",
    subtitle: "A country information browser built on the REST Countries API",
    context: "Team project",
    role: "team",
    roleTitle: "Frontend developer",
    contribution:
      "Built the frontend interface: created the global search and multi-parameter filtering controls, population sorting tables, dark mode toggle, and the interactive endpoint query tool.",
    year: "2026",
    summary:
      "An interactive reference tool to search and compare country statistics worldwide by region, language, and population, featuring live API inspection.",
    solution:
      "A Next.js application built with Radix UI primitives and Tailwind CSS, querying the REST Countries API directly from the client. Filtering and sorting run against the fetched dataset, and a dedicated tester panel lets users execute raw queries against chosen endpoints.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS v4", "Radix UI", "Vitest"],
    keyFeatures: [
      "Search and filter countries by name, language, and geographical region",
      "Sort country lists dynamically by population and area",
      "Direct REST Countries endpoint query tool with formatted response viewer",
      "Full dark and light mode support",
      "Component test coverage with Vitest",
    ],
    liveDemo: "https://geo-explore-eight.vercel.app",
    heroImage: "/projects/geoexplore-cover.png",
    gallery: ["/projects/geoexplore-cover.png"],
  },
  {
    slug: "lens",
    index: 9,
    title: "LENS",
    subtitle: "Automated ID scanning system for library entry logging",
    context: "Team project",
    role: "team",
    roleTitle: "Frontend developer",
    contribution:
      "Built the frontend application: implemented the automated barcode and ID scanning kiosk flow, the daily entry records dashboard for library staff, and the administrative export tools.",
    year: "2025-2026",
    summary:
      "The Library Entry Notation System (LENS) automates student and faculty library check-ins at USTP-CDO using barcode and ID scanning, replacing paper logbooks with digital tracking.",
    solution:
      "A React and Vite frontend using TanStack Query for server state caching and React Router for view navigation, communicating with an attendance service that validates scanned student IDs and persists entry timestamps.",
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
      "Barcode and student ID scan sign-in for university students and faculty",
      "Live daily entry logs view for library administrators",
      "Filtered CSV export of attendance records",
      "Accessible kiosk interface built with Radix UI and Tailwind CSS",
    ],
    liveDemo: "https://im-library-frontend.vercel.app",
    heroImage: "/projects/lens-cover.png",
    gallery: ["/projects/lens-cover.png"],
  },
  {
    slug: "flashcardx",
    index: 10,
    title: "flashcardx",
    subtitle: "An Anki-style study app that runs entirely in the browser",
    context: "Personal project",
    role: "solo",
    roleTitle: "Design and front end, solo",
    year: "2026",
    summary:
      "A spaced-repetition study app for reviewer decks. Cards are answered, rated, and rescheduled on the device itself, with no account and no server.",
    contribution:
      "Designed and built the application solo: wrote the spaced-repetition scheduler, the in-browser Anki file importer, the study and review screens, and the offline support.",
    solution:
      "A statically exported Next.js app deployed to Vercel. Anki .apkg files are unzipped with fflate and read with sql.js running in WebAssembly, decks are stored in IndexedDB, and review progress is kept in localStorage. Scheduling is a small SM-2 variant using Anki's four ratings.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Base UI",
      "sql.js",
      "WebAssembly",
      "IndexedDB",
      "Service Worker",
      "Node test runner",
    ],
    keyFeatures: [
      "Multiple-choice and flip cards rated Again, Hard, Good, or Easy",
      "Spaced-repetition scheduling with the next interval shown on each rating button",
      "Import of any Anki .apkg deck, parsed entirely in the browser",
      "Per-deck progress with cards missed today, most-missed cards, and flagged cards",
      "Flag a card, add a note, or correct its answer while studying",
      "Keyboard shortcuts for answering, rating, and undo",
      "Works offline once loaded",
    ],
    github: "https://github.com/msallsundaee/flashcardx",
    liveDemo: "https://flashcardx.bea-b.site",
    gallery: [],
  },
];

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
