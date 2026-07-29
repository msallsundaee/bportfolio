# bportfolio

Bea Clarise Bacaling's portfolio. An editorial-styled site built with the Next.js App Router.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, React Server Components)
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) for scroll reveals and transitions
- [Phosphor Icons](https://phosphoricons.com)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

All copy lives in `src/data/`, one file per page (`home.ts`, `about.ts`, `projects.ts`,
`experience.ts`, `skills.ts`, `contact.ts`), plus `site.ts` for identity shared across
pages (name, role, location, footer tagline). Edit the relevant file directly; no CMS.

## Scripts

```bash
npm run dev     # local dev server
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # eslint
```

## Deployment

Deployed on [Vercel](https://vercel.com). Pushing to the connected branch triggers a
build automatically; no environment variables are required.

Before the first production deploy, update `url` in `src/data/site.ts` to the real
domain (it currently holds a placeholder) so social previews, the sitemap, and
`robots.txt` resolve correctly.
