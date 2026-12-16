import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StageDeck, type Slide } from "@/components/stage-deck";
import { PointList } from "@/components/stage-visual";
import { JOBS, LINKS, OTHER_PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About | Goodluck Lawani",
  description:
    "Goodluck Lawani studied civil engineering and moved into software through ALX. Four years of frontend work across a marketplace, healthcare software and IoT monitoring.",
  alternates: { canonical: "/about" },
};

const slides: Slide[] = [
  {
    key: "me",
    bg: "/images/bg/about-me.webp",
    name: "Me",
    stage: "#0058b0",
    tint: "#4cb6ff",
    frame: "panel",
    copy: (
      <>
        <small>About / Me</small>
        <div className="chapter-copy">
          <h2>Hi, I’m Goodluck.</h2>
          <p>
            I studied civil engineering, then got into software through ALX. Four years later I still get the same
            kick from building the thing I wish already existed.
          </p>
          <p>That’s how most of my side projects started, from an FPL planner to a reader for my own books.</p>
          <div className="actions">
            <Link href="/contact" className="pill">
              Get in touch
            </Link>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </>
    ),
    visual: (
      <PointList
        points={[
          {
            label: "Playing",
            value: (
              <span className="egg" tabIndex={0} title="Type gg anywhere">
                Call of Duty Mobile
              </span>
            ),
          },
          { label: "Managing", value: "An FPL squad, every gameweek" },
          { label: "Watching", value: "Anime and K-dramas" },
          { label: "Rewatching", value: "Avatar, again" },
        ]}
      />
    ),
  },
  {
    key: "experience",
    bg: "/images/bg/about-experience.webp",
    name: "Experience",
    stage: "#263244",
    tint: "#9fc2ff",
    frame: "panel",
    copy: (
      <>
        <small>About / Experience</small>
        <div className="chapter-copy">
          <h2>Experience</h2>
          <p>Frontend work on a crop marketplace, care-home software and IoT monitoring.</p>
          <div className="actions">
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </>
    ),
    visual: (
      <PointList
        points={JOBS.map((job) => ({
          key: job.company,
          label: job.dates,
          value: (
            <>
              <strong>{job.company}</strong>
              <span className="row-sub">{job.role}</span>
              <span className="row-line">{job.line}</span>
            </>
          ),
        }))}
      />
    ),
  },
  {
    key: "side",
    bg: "/images/bg/about-side-projects.webp",
    name: "Side projects",
    stage: "#14595f",
    tint: "#5fd0d6",
    frame: "panel",
    copy: (
      <>
        <small>About / Side projects</small>
        <div className="chapter-copy">
          <h2>Side projects</h2>
          <p>Apps and bots I made to fix one specific problem, mostly my own.</p>
        </div>
      </>
    ),
    visual: (
      <PointList
        points={OTHER_PROJECTS.map((p) => ({
          key: p.name,
          label: p.stack,
          value: (
            <>
              <strong>
                {p.link ? (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.name} <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  p.name
                )}
              </strong>
              <span className="row-line">{p.line}</span>
            </>
          ),
        }))}
      />
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="shell" id="top">
      <SiteHeader current="about" />
      <main>
        <StageDeck
          heading="About me"
          intro="Who I am, where I’ve worked, and the smaller things I’ve made along the way."
          label="About"
          slides={slides}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
