export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  solution: string;
  techStack: string[];
  keyFeatures: string[];
  challenges: string[];
  lessonsLearned: string[];
  github: string;
  liveDemo?: string;
  heroImage: string;
  gallery: string[];
  featured?: boolean;
  year: string;
  index: number;
};
