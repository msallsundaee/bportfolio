export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  locale: string;
  role: string;
  tagline: string;
  /** Front-page standfirst. Kept under 20 words so the nameplate fits the fold. */
  deck: string;
  introduction: string;
  location: string;
  issue: string;
  edition: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};
