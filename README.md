# Goodluck Lawani: portfolio

My portfolio. Live at **[goodydev.vercel.app](https://goodydev.vercel.app)**.

Every page fits on one screen: a heading, one coloured stage and a row of tabs. Six projects each get a tabbed case study, and every tab has its own background generated with Google Flow. The previous version of the site is kept at [/v1](https://goodydev.vercel.app/v1) for comparison.

How it was made, from the first brainstorm to shipping: [docs/how-i-built-this.md](docs/how-i-built-this.md).

## Stack

Next.js 16 (App Router, every page static), React 19, TypeScript and plain CSS. Geist and Geist Mono are served locally, icons come from Phosphor, and the social preview is drawn with `next/og`. Deployed on Vercel from `main`.

## Running it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build
pnpm lint
```

## How it's put together

| Path | What's there |
| --- | --- |
| `src/components/stage-deck.tsx` | The one layout every page uses: heading, stage, tabs. Handles arrow keys anywhere on the page, swipe on touch, crossfading backgrounds, and opening on a given tab with `?p=<key>`. |
| `src/lib/projects.ts` | All project content: copy, colours, screenshots, case-study tabs and the backgrounds for each. |
| `src/components/showcase.tsx` | The home page: one stage slide per project. |
| `src/app/work/[slug]/page.tsx` | Case studies, generated from `projects.ts`. |
| `src/app/about`, `src/app/contact` | About (Me, Experience, Side projects) and Get in touch. |
| `src/app/globals.css` | All styles, including the stage, tabs, fact lists and phone layout. |
| `public/images/bg` | Generated stage backgrounds, one per tab. |
| `public/images/work` | Project screenshots. Books and Tasks use sample data. |
| `public/v1` | A static export of the previous site, served at `/v1` and kept out of search results. |
| `docs/design` | The design concepts the site started from. |

## Adding a project

1. Add an entry to `PROJECTS` in `src/lib/projects.ts`: name, stage colour (white text on it needs to pass WCAG AA), a screenshot, and its case-study sections.
2. Give the project and each section a background in `public/images/bg`. A 16:9 image with a calm left side keeps the text readable.
3. The home page tab and the case study at `/work/<slug>` appear automatically.
