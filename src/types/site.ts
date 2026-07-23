export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  locale: string;
  role: string;
  tagline: string;
  introduction: string;
  issue: string;
  edition: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};
