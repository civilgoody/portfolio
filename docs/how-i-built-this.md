# How I rebuilt my portfolio

December 2026. Live at [goodydev.vercel.app](https://goodydev.vercel.app). The old version is kept at [/v1](https://goodydev.vercel.app/v1) so you can compare.

## Why

My old portfolio worked, but it looked ordinary. A hero, a skills list, an experience timeline, project cards. It said what I do and nothing about how I care about the details. I also needed to add ExportPadi, the marketplace whose whole frontend I built at Rokswood.

## Exploring, and what I threw away

I started brainstorming with Claude Code. It asked questions one at a time (what feeling, which audience, which projects, how deep) and showed mockups in a browser tab as we went. Most of what came out of that round I rejected:

- A generic dark developer site. Too safe.
- A "sniper" concept built around Call of Duty Mobile. Too forced.
- Anything built on grids of cards. That's an AI slop tell now.
- Anything that leaned on Lagos as an identity. I'm applying for roles abroad, and where I live isn't the story.

I switched Claude to a different design skill (impeccable) partway through, and it also generated image mockups through Codex. Still not it.

In parallel I opened ChatGPT with Astra 6.3, its most expensive model, and asked it for design directions. It mocked up three: **Editorial**, **Showcase** and **Notebook**. Showcase was the one: one big coloured stage per project, an angled screenshot, tabs to switch.

Here's the part I'm happy with. Letting Astra build the whole site would have burned through tokens. So I asked it for a written brief instead: colours, type, positioning, page structure, case study outline, motion, technical requirements and a roadmap. Then I handed that brief to Claude Code to build.

## Building it with Claude Code

Claude worked inside my repo from the brief. A few things it did that I'd want from any engineer:

- **Checked facts against the code.** Before writing a single technical claim in a case study, it read each project's repo: EzzFpl's crons and auth, Books' chunked uploads and retry outbox, PQ Library's Prisma schema, Tasks' MCP tools. ExportPadi belongs to Rokswood, so it stuck to what's public plus my own commit counts.
- **Kept my private data private.** Books and Tasks are personal apps with my real books, notes and tasks in them. The portfolio shows screenshots from local copies running sample data, and doesn't link to the real apps.
- **Checked its own work.** It screenshotted every page at desktop and phone sizes with a headless browser, ran the build, lint and type checks, and fixed what it found.

The first build followed the brief literally and I didn't like it. The home page was a long scroll with sections stacked under the showcase. I liked that the Showcase put everything useful in one view, so I asked for every page to work that way. Claude turned the showcase into one reusable stage component and rebuilt the site around it:

- **Work, About and Get in touch** are each a heading, one coloured stage and a row of tabs.
- **Case studies** became tabs (Overview, Why I built it, How it works, Trade-offs…) instead of long pages. Every desktop page fits on one screen with no scrolling.
- Tabs with no screenshot to show get a short fact list drawn on the stage instead.

Then a lot of small steering: smaller type, shorter copy, no headshot, a proper football instead of an American one, arrow keys that work anywhere on the page, a quiet "all projects" icon to get back from a case study.

## The backgrounds

The stages looked plain as flat colour, so I asked Claude to make backgrounds with Google Flow. It opened Flow in my own browser, wrote a prompt per tab, waited for each image, downloaded it and named it for its tab. Every page and every case study tab has its own background, 35 on the live site.

The brief for every prompt was the same: one colour per project, a subject taken from the project (floodlights and jerseys for EzzFpl, grain sacks and containers for ExportPadi, book pages for Books, pencils and filing cards for PQ Library), and a calm left side so white text stays readable.

A few honest notes:

- Flow used Nano Banana 3 for the first images and Nano Banana 2.1 for later ones. When I checked after the first batch, it hadn't touched my daily Flow credits.
- Flow's assistant sometimes merged two prompts into one run, so two downloads got the wrong names. Claude caught it by checking every file on a contact sheet and renamed them.
- I didn't like the first About backgrounds, so those were redone with real objects in them. On tabs with fact lists, only the side behind the list is shaded now, so the art stays visible.

## Shipping

- **Favicon:** the three blue bars from the header, at every size, plus an updated web manifest.
- **The old site:** Vercel's old deployment URL sits behind a login, so Claude built the previous version as a static copy and put it inside the new site at `/v1`, hidden from search engines.
- **Deploy:** one branch, one pull request, squash-merged to main. Vercel deployed it in under two minutes, and every route checked out on the live site.

## Stack

Next.js 16 (App Router, all pages static), React 19, TypeScript, plain CSS, Geist and Geist Mono served locally, Phosphor icons, `next/og` for the social image, deployed on Vercel.

## What I'd tell someone doing the same

- Use the expensive model to think and the cheaper one to build. A written brief is the handoff.
- Say no early and often. Most of the good decisions here started as "I don't like this".
- Make the AI check facts against your code. A portfolio that overclaims is worse than a plain one.
- Look at every image yourself. Generated assets go wrong in small ways.
