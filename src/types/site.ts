/**
 * Identity stamped on more than one page: the header wordmark, the footer,
 * root `<head>` metadata, and the small dateline/byline that repeats on
 * Home, About, and Contact. If a piece of copy only ever appears on a single
 * route, it does not belong here — put it in that route's own data file
 * (`src/data/home.ts`, `src/data/about.ts`, and so on) instead.
 */
export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  locale: string;
  role: string;
  tagline: string;
  location: string;
  issue: string;
  edition: string;
};
