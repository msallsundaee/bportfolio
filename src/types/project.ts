export type ProjectRole = "solo" | "team";

export type Project = {
  slug: string;
  index: number;
  title: string;
  subtitle: string;
  summary: string;
  /** What the project set out to solve. Omitted until confirmed by Bea. */
  problem?: string;
  /** How it was built to solve it. Omitted until confirmed by Bea. */
  solution?: string;
  techStack: string[];
  keyFeatures: string[];
  /** Subjective, supplied by Bea, never inferred. */
  challenges?: string[];
  /** Subjective, supplied by Bea, never inferred. */
  lessonsLearned?: string[];
  /** Omitted when the repository is private, so no link 404s. */
  github?: string;
  liveDemo?: string;
  /** Set when the live URL is not currently resolving. */
  liveDemoOffline?: boolean;
  /** Omitted when no real screenshot or brand asset exists, so no placeholder is faked. */
  heroImage?: string;
  gallery: string[];
  featured?: boolean;
  year: string;
  context: string;
  role: ProjectRole;
  /** What Bea actually did on this one, stated plainly. */
  roleTitle: string;
  /** Honest scope of Bea's contribution on team projects. */
  contribution?: string;
};
