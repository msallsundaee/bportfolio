export type Cta = {
  label: string;
  href: string;
};

export type HomeContent = {
  /** Front-page standfirst. Kept under 20 words so the nameplate fits the fold. */
  deck: string;
  primaryCta: Cta;
  secondaryCta: Cta;
};
