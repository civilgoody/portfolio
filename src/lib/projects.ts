export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  frame: "desktop" | "phone";
};

/** A short fact list drawn on the stage, for sections with nothing to screenshot. */
export type Point = { label: string; value: string };

export type Section = {
  title: string;
  body: string[];
  visual: Shot | Point[];
  /** Generated background for this tab, in /images/bg. */
  bg: string;
  /** Optional link shown under the copy. */
  link?: { label: string; href: string };
};

export type Project = {
  slug: string;
  name: string;
  /** One short line of context, shown above the name on the stage. */
  kind: string;
  /** Stage colour. White text on it passes WCAG AA. */
  stage: string;
  /** Lighter tint of the stage colour, for accents on the dark page. */
  tint: string;
  pitch?: boolean;
  /** Generated stage background, in /images/bg. */
  bg: string;
  /** One or two sentences for the home stage. */
  pitchLine: string;
  /** Opening paragraph of the case study. */
  summary: string;
  /** Role and stack, shown beside the case-study heading. */
  role: string;
  stack: string;
  links: { live?: string; source?: string; writeup?: string };
  /** Shown when there is no public link, so the missing link reads as a choice. */
  privacyNote?: string;
  stageShot: Shot;
  sections: Section[];
};

const shot = (src: string, alt: string, frame: Shot["frame"] = "desktop"): Shot =>
  frame === "phone"
    ? { src, alt, frame, width: 780, height: 1328 }
    : { src, alt, frame, width: 1440, height: 900 };

export const PROJECTS: Project[] = [
  {
    slug: "ezzfpl",
    bg: "/images/bg/ezzfpl.webp",
    name: "EzzFpl",
    kind: "Side project / Fantasy football",
    stage: "#243cff",
    tint: "#5d8bff",
    pitchLine:
      "I built a fantasy football planner that syncs squads across devices and tracks player price changes over time.",
    summary:
      "I play Fantasy Premier League every week. Planning transfers meant using one app to plan and then replaying the plan by hand in the official one, so I built a planner that keeps the whole plan in one place.",
    role: "Design, frontend and backend, solo. Since October 2025.",
    stack: "Next.js, TypeScript, MongoDB, Better Auth",
    links: { live: "https://ezzfpl.vercel.app" },
    stageShot: {
      src: "/images/ezz.webp",
      width: 1560,
      height: 1000,
      alt: "EzzFpl's pitch view of a squad next to a searchable list of players",
      frame: "desktop",
    },
    sections: [
      {
        title: "Why I built it",
        bg: "/images/bg/ezzfpl-1.webp",
        body: [
          "Most FPL managers plan in a third-party tool and then make the same moves again in the official app. That second step is where plans get lost.",
          "EzzFpl lets you load your real team, step through future gameweeks and try transfers, captains and chips without touching your actual squad. You can keep up to twelve plans side by side.",
        ],
        visual: shot("/images/work/ezzfpl-phone.webp", "The planner on a phone, showing the squad on a pitch", "phone"),
      },
      {
        title: "How it works",
        bg: "/images/bg/ezzfpl-2.webp",
        body: [
          "Next.js API routes sit in front of the public FPL API, so the client always talks to one place.",
          "Plans live in the browser first, so you can plan without an account. Sign in and your plans are copied to MongoDB: merged with what's on the device the first time, pushed after each change and refreshed when you switch devices.",
          "The FPL API has no price history, so a daily cron job snapshots every player's price and records what changed.",
        ],
        visual: [
          { label: "Plans", value: "Browser first, synced to MongoDB" },
          { label: "Sign-in", value: "Better Auth, email or Google" },
          { label: "Prices", value: "Daily Vercel cron snapshot" },
          { label: "xPts", value: "Tracked twice a day" },
        ],
      },
      {
        title: "Hard parts",
        bg: "/images/bg/ezzfpl-3.webp",
        body: [
          "My first planner edited the squad directly. Every transfer, swap and captain change rewrote the saved team, and the bugs kept piling up until the planner broke.",
          "I rebuilt it around event sourcing. Each change is now a timestamped event, and the squad, bank and free transfers for any gameweek are worked out by replaying those events in order. Wildcard changes carry forward, Free Hit changes snap back after one week, and free transfers build up to five.",
          "Because a plan is just a list of events, I can keep several plans side by side and flag a transfer that no longer fits your real squad.",
        ],
        visual: [
          { label: "Stored", value: "Events, not squads" },
          { label: "Rebuilt", value: "By replaying every gameweek in order" },
          { label: "Chips", value: "Wildcard persists, Free Hit reverts" },
          { label: "Conflicts", value: "Flagged against your real squad" },
        ],
      },
      {
        title: "What I learned",
        bg: "/images/bg/ezzfpl-4.webp",
        body: [
          "After I shared it, traffic jumped and a lot of new visitors left straight away. They were landing on an empty planner. Now first-time visitors see a sample team with a clear way to load their own.",
          "Watching real people use it taught me more than polishing it on my own would have.",
        ],
        visual: shot("/images/work/ezzfpl-prices.webp", "The Price Watch page, listing players predicted to rise or fall"),
      },
    ],
  },
  {
    slug: "exportpadi",
    bg: "/images/bg/exportpadi.webp",
    name: "ExportPadi",
    kind: "Rokswood / Marketplace",
    stage: "#00634d",
    tint: "#3fd4a4",
    pitchLine:
      "I built the whole frontend of a crop marketplace: buyer, seller and admin apps in one repo.",
    summary:
      "ExportPadi connects farmers and aggregators with buyers abroad who want African crops. I built its entire frontend on my own: three Next.js apps for buyers, sellers and admins.",
    role: "Sole frontend engineer at Rokswood. Sep 2025 to Oct 2026.",
    stack: "Next.js, TypeScript, Turborepo",
    links: { live: "https://exportpadi.com" },
    stageShot: shot(
      "/images/work/exportpadi-home.webp",
      "ExportPadi's homepage, with a live crop price ticker and a row of farm and shipping photos",
    ),
    sections: [
      {
        title: "The job",
        bg: "/images/bg/exportpadi-1.webp",
        body: [
          "Buyers, sellers and admins each need something different from the same marketplace. Buyers browse and buy crops, sellers list what they produce, and admins keep it all running.",
          "ExportPadi was my first project at Rokswood. I owned the frontend end to end and wrote 500 of its 540 frontend commits.",
        ],
        visual: shot("/images/work/exportpadi-listings.webp", "Featured crop listings with prices, ratings and stock"),
      },
      {
        title: "How it’s built",
        bg: "/images/bg/exportpadi-2.webp",
        body: [
          "Each audience got its own Next.js app. All three live in one Turborepo and share a UI package and a config package.",
          "That split keeps each app focused on its own users, while the shared packages stop three apps built by one person from drifting apart. A fix to a shared component lands everywhere at once.",
        ],
        visual: [
          { label: "Apps", value: "Buyer, seller and admin" },
          { label: "Repo", value: "One Turborepo" },
          { label: "Shared", value: "UI package, config package" },
          { label: "Commits", value: "500 of 540 on the frontend" },
        ],
      },
      {
        title: "Where it is now",
        bg: "/images/bg/exportpadi-3.webp",
        body: [
          "ExportPadi is live and in its marketing phase. The buyer, seller and admin apps sit behind sign-in, so the screens here are from the public site.",
        ],
        visual: shot("/images/work/exportpadi-how.webp", "The how it works section: join, list or search, pay, track, get paid"),
      },
    ],
  },
  {
    slug: "books",
    bg: "/images/bg/books.webp",
    name: "Books",
    kind: "Side project / Reading",
    stage: "#913d24",
    tint: "#f08a66",
    pitchLine:
      "I built an offline reader for my own EPUBs, with every book backed up to Telegram.",
    summary:
      "I wanted something as simple as Apple Books for EPUBs I already own, where my phone could never quietly delete them. So I built a reader that works offline and keeps the real copy of every book somewhere safe.",
    role: "Design, frontend and backend, solo. November 2026.",
    stack: "Next.js, IndexedDB, MongoDB, Telegram Bot API",
    links: {},
    privacyNote: "Books is a personal app, so it isn’t public. The screenshots use sample books.",
    stageShot: shot(
      "/images/work/books-shelf.webp",
      "The Books shelf on a phone, with five book covers and a reading streak at the top",
      "phone",
    ),
    sections: [
      {
        title: "Why I built it",
        bg: "/images/bg/books-1.webp",
        body: [
          "iOS can clear a web app's storage when it needs space. For a reader, that means losing your books. I wanted the copy on my phone to be a cache, with the real one kept somewhere I control.",
          "It also has a daily reading goal and a streak that forgives a forgotten day if you have earned a freeze.",
        ],
        visual: [
          { label: "Problem", value: "iOS can clear web app storage" },
          { label: "Fix", value: "Phone caches, Telegram keeps the copy" },
          { label: "Habit", value: "Daily goal and a streak with freezes" },
        ],
      },
      {
        title: "How it works",
        bg: "/images/bg/books-2.webp",
        body: [
          "It installs to the Home Screen and renders EPUBs with foliate-js. Each book is cached in IndexedDB, so a book you've opened once reads fine offline.",
          "The permanent copy lives in a private Telegram channel through the Bot API. Book details, reading progress and highlights live in MongoDB.",
        ],
        visual: [
          { label: "Reader", value: "foliate-js" },
          { label: "Offline", value: "IndexedDB cache" },
          { label: "Backup", value: "Private Telegram channel" },
          { label: "Progress", value: "MongoDB, newest position wins" },
        ],
      },
      {
        title: "Trade-offs",
        bg: "/images/bg/books-3.webp",
        body: [
          "Vercel caps a request body at about 4.5MB, so uploads go up in 4MB pieces. The server puts the book together and posts it to Telegram once. Leftover pieces expire after a day.",
          "Every step can safely run twice. A retried finish that arrives after the backup returns the saved book instead of posting it again.",
        ],
        visual: [
          { label: "4.5MB", value: "Vercel’s request body limit" },
          { label: "4MB", value: "Size of each upload piece" },
          { label: "20MB", value: "Largest book the Bot API can return" },
          { label: "1 day", value: "Before leftover pieces expire" },
        ],
      },
      {
        title: "Reliability",
        bg: "/images/bg/books-4.webp",
        body: [
          "Writes go through a small outbox. Each kind of write runs in order and retries with backoff, up to 30 seconds apart, and tries again straight away when the phone comes back online.",
          "Errors that would fail the same way every time are dropped instead of retried forever.",
        ],
        visual: [
          { label: "Order", value: "One queue per kind of write" },
          { label: "Retry", value: "Backoff, up to 30 seconds" },
          { label: "Wake", value: "On reconnect or app focus" },
          { label: "Give up", value: "Only on errors that won’t change" },
        ],
      },
    ],
  },
  {
    slug: "pq-library",
    bg: "/images/bg/pq-library.webp",
    name: "PQ Library",
    kind: "Side project / Education",
    stage: "#6b378a",
    tint: "#c08cf0",
    pitchLine:
      "I built an archive of past exam papers that 382 students used in its first three months.",
    summary:
      "Finding past exam papers at the University of Lagos meant asking around. I built an archive where engineering students can go straight to the papers for their courses.",
    role: "Design, frontend and backend, solo.",
    stack: "Next.js, Prisma, MongoDB, PWA",
    links: { live: "https://pql.vercel.app" },
    stageShot: {
      src: "/images/pq.webp",
      width: 1560,
      height: 878,
      alt: "PQ Library's course list for a semester, each course with a button to open its past questions",
      frame: "desktop",
    },
    sections: [
      {
        title: "Why I built it",
        bg: "/images/bg/pq-library-1.webp",
        body: [
          "Past questions are one of the best ways to prepare for an exam, but they were scattered across group chats and photocopies. I wanted every engineering student to find them in a few taps.",
        ],
        visual: shot("/images/work/pq-library-home.webp", "PQ Library's home page, with department, level and semester pickers"),
      },
      {
        title: "How it works",
        bg: "/images/bg/pq-library-2.webp",
        body: [
          "You pick your department, level and semester and land on that semester's courses. It installs like an app and has an offline page for when the connection drops.",
          "The data is modelled with Prisma. It started in Postgres and now lives in MongoDB. Each question file is kept between 300KB and 2MB so it opens quickly on a phone.",
        ],
        visual: [
          { label: "Find", value: "Department, level, semester" },
          { label: "Data", value: "Prisma, Postgres then MongoDB" },
          { label: "Files", value: "300KB to 2MB each" },
          { label: "Offline", value: "Installable, with an offline page" },
        ],
      },
      {
        title: "Contributions",
        bg: "/images/bg/pq-library-3.webp",
        body: [
          "Students can send in papers as files or as a link. The server zips the files and posts them to a private Telegram channel, where they're reviewed before going into the archive.",
        ],
        visual: [
          { label: "Send", value: "Files or a link" },
          { label: "Review", value: "Zipped into a private Telegram channel" },
          { label: "Limit", value: "50MB per upload" },
        ],
      },
      {
        title: "Results",
        bg: "/images/bg/pq-library-4.webp",
        body: ["In its first three months it had over 5,000 views from 382 students, and 61% of visits were engaged."],
        visual: [
          { label: "Users", value: "382" },
          { label: "Views", value: "5,000+" },
          { label: "Engaged", value: "61% of visits" },
          { label: "Period", value: "First three months" },
        ],
      },
    ],
  },
  {
    slug: "tasks",
    bg: "/images/bg/tasks.webp",
    name: "Tasks",
    kind: "Side project / Productivity",
    stage: "#8a2045",
    tint: "#ff7aa5",
    pitchLine: "I built a task list for my iPhone that reminds me on time, resets my routines and lets ChatGPT add tasks for me.",
    summary:
      "I wanted one place for tasks and notes that opened instantly on my phone and actually reminded me. So I built my own and installed it to my Home Screen.",
    role: "Design, frontend and backend, solo. November 2026.",
    stack: "Next.js, MongoDB, Web Push, MCP",
    links: {},
    privacyNote: "Tasks is a personal app, so it isn’t public. The screenshot uses sample tasks.",
    stageShot: shot("/images/work/tasks-list.webp", "The Tasks list on a phone, with sample tasks and a button to add one", "phone"),
    sections: [
      {
        title: "Why I built it",
        bg: "/images/bg/tasks-1.webp",
        body: [
          "My to-dos were spread across notes, reminders and chats. I wanted one list that opens instantly, works offline and nudges me at the time I chose.",
          "It lives on my Home Screen like any other app, and a service worker keeps it opening fast even with no connection.",
        ],
        visual: [
          { label: "Opens", value: "Instantly, even offline" },
          { label: "Installs", value: "To the iPhone Home Screen" },
          { label: "Holds", value: "Tasks, notes and history" },
        ],
      },
      {
        title: "How it works",
        bg: "/images/bg/tasks-2.webp",
        body: [
          "Tasks, notes and history live in MongoDB behind Next.js API routes. Lists reorder by drag and drop with dnd-kit, and notes are written in Markdown.",
          "Recurring tasks uncheck themselves at the start of each day, week or month, so routines reset without me touching them.",
        ],
        visual: [
          { label: "Reorder", value: "Drag and drop with dnd-kit" },
          { label: "Repeat", value: "Daily, weekly or monthly" },
          { label: "Notes", value: "Markdown" },
          { label: "Data", value: "MongoDB" },
        ],
      },
      {
        title: "Reminders",
        bg: "/images/bg/tasks-3.webp",
        body: [
          "iPhone web apps can't schedule their own notifications, so a small Cloudflare worker calls the app on a timer. The app checks what's due and sends a web push notification.",
        ],
        visual: [
          { label: "Timer", value: "Cloudflare cron worker" },
          { label: "Check", value: "Next.js API route" },
          { label: "Send", value: "Web Push" },
        ],
      },
      {
        title: "ChatGPT connector",
        bg: "/images/bg/tasks-4.webp",
        body: [
          "Tasks also speaks MCP, so ChatGPT can read and change it. I can talk through my day and have the tasks, reminders and notes land in the app.",
        ],
        visual: [
          { label: "Tasks", value: "List, add, update, reorder" },
          { label: "Reminders", value: "List, add, delete" },
          { label: "Notes", value: "List, read, create" },
          { label: "History", value: "What I finished and when" },
        ],
      },
    ],
  },
  {
    slug: "this-site",
    bg: "/images/bg/this-site.webp",
    name: "This site",
    kind: "Portfolio / This one",
    stage: "#1d2b45",
    tint: "#4cb6ff",
    pitchLine: "I rebuilt my portfolio with Claude and ChatGPT, so every page fits on one screen, with a background for every tab made in Google Flow.",
    summary:
      "My old portfolio worked, but it felt plain and said little about how I work. I rebuilt it around one idea: everything useful on a page should fit on one screen.",
    role: "Design and build, solo. December 2026.",
    stack: "Next.js, React, TypeScript, CSS",
    links: {
      source: "https://github.com/civilgoody/portfolio",
      writeup: "https://github.com/civilgoody/portfolio/blob/main/docs/how-i-built-this.md",
    },
    stageShot: shot("/images/work/this-site-home.webp", "This portfolio's home page, with the EzzFpl stage and project tabs"),
    sections: [
      {
        title: "Why I rebuilt it",
        bg: "/images/bg/this-site-5.webp",
        link: { label: "Open the old site", href: "/v1" },
        body: [
          "The old site was a familiar template: a hero, a skills list, an experience timeline and project cards. It told you what I do but not how I care about the details.",
        ],
        visual: shot("/images/work/this-site-before.webp", "The old portfolio: an About section with a skills list and an experience timeline"),
      },
      {
        title: "Exploring",
        bg: "/images/bg/this-site-1.webp",
        body: [
          "I brainstormed with Claude and ChatGPT side by side. Claude pitched a few directions I turned down. For the concepts I used Astra 6.3, ChatGPT's most expensive model, and it mocked up three: Editorial, Showcase and Notebook. I picked Showcase.",
          "Letting Astra build the whole site would have burned through tokens. So I had it write a brief instead, and switched to Claude for the build.",
        ],
        visual: shot("/images/work/this-site-concepts.webp", "Three design concepts, Editorial, Notebook and Showcase, with Showcase in front"),
      },
      {
        title: "Built with Claude",
        bg: "/images/bg/this-site-4.webp",
        body: [
          "Claude Code built it from Astra's brief, inside my repo. It read each project's code before writing a single technical claim, swapped my private apps for sample data, and screenshotted every page to check its own work.",
          "I steered the whole way: one screen per page, smaller type, fewer words.",
        ],
        visual: [
          { label: "Brief", value: "Written by ChatGPT’s Astra 6.3" },
          { label: "Build", value: "Claude Code, in my repo" },
          { label: "Facts", value: "Checked against each project's code" },
          { label: "Review", value: "Screenshots of every page" },
        ],
      },
      {
        title: "One screen",
        bg: "/images/bg/this-site-2.webp",
        body: [
          "Every page is the same stage: a heading, one coloured panel and tabs underneath. Case studies became tabs instead of long scrolls, so you can read a whole project without scrolling.",
        ],
        visual: [
          { label: "Pages", value: "Work, About, Get in touch" },
          { label: "Case studies", value: "Six, in tabs" },
          { label: "Scrolling", value: "None on desktop" },
        ],
      },
      {
        title: "Backgrounds",
        bg: "/images/bg/this-site-3.webp",
        body: [
          "Claude opened Google Flow in my own browser and made every background itself with Google's Nano Banana models: it wrote a prompt per tab, waited for each image, downloaded it and checked it by eye.",
          "35 backgrounds in all, one for each tab on the site.",
        ],
        visual: {
          src: "/images/work/this-site-flow-chat.webp",
          width: 1297,
          height: 750,
          alt: "Google Flow with generated watch, paper and keyboard backgrounds, and the prompt that made them in the chat panel",
          frame: "desktop",
        },
      },
      {
        title: "The details",
        bg: "/images/bg/this-site-6.webp",
        body: [
          "Arrow keys, Home and End move between tabs, a swipe works on touch, and animations switch off for anyone who prefers reduced motion. And there's a small easter egg if you type gg.",
        ],
        visual: [
          { label: "Keyboard", value: "Arrows, Home, End" },
          { label: "Touch", value: "Swipe between tabs" },
          { label: "Motion", value: "Respects reduced motion" },
          { label: "Privacy", value: "Sample data for private apps" },
        ],
      },
    ],
  },
];

export type SideProject = {
  name: string;
  line: string;
  stack: string;
  link?: { label: string; href: string };
};

export const OTHER_PROJECTS: SideProject[] = [
  {
    name: "Cybermedical",
    line: "Ranks attack reports and writes an AI analysis.",
    stack: "Next.js, Supabase, AI SDK",
    link: { label: "Source", href: "https://github.com/civilgoody/cybermedical" },
  },
  {
    name: "Shazam Bot",
    line: "Names the song in any video or voice note.",
    stack: "Telegram bot, Python",
  },
  {
    name: "Liz",
    line: "Send a video link, get the video back.",
    stack: "Telegram bot, yt-dlp",
  },
  {
    name: "xclip",
    line: "Cuts clips and stills at the times you type.",
    stack: "Telegram bot, ffmpeg",
  },
  {
    name: "Gallery",
    line: "A Pinterest-style wall for my Telegram media.",
    stack: "Node, Fastify",
  },
];

export const JOBS = [
  {
    company: "Rokswood",
    role: "Frontend Engineer",
    dates: "Sep 2025 - Oct 2026",
    line: "Sole frontend engineer on ExportPadi. Then built most of Rokswood Pulse, an IoT monitoring platform.",
  },
  {
    company: "CareSync Healthcare",
    role: "Frontend Developer",
    dates: "Feb - Sep 2025",
    line: "Top contributor on a care-home platform: client records, care-plan forms, e-signatures.",
  },
  {
    company: "QILO",
    role: "Frontend Developer, freelance",
    dates: "2022 - 2023",
    line: "Shipped Next.js features and fixes with the product team.",
  },
];

export const EMAIL = "goodydev3@gmail.com";

export const LINKS = {
  email: `mailto:${EMAIL}`,
  call: "https://cal.com/civilgoody",
  github: "https://github.com/civilgoody",
  linkedin: "https://www.linkedin.com/in/goodydev",
};

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
