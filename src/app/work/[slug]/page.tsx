import { ArrowRight, ArrowUpRight, SquaresFour } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StageDeck, type Slide } from "@/components/stage-deck";
import { isShot, PointList, ShotImage } from "@/components/stage-visual";
import { getProject, PROJECTS } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.name} | Goodluck Lawani`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.summary, url: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const colours = { stage: project.stage, tint: project.tint, pitch: project.pitch, bg: project.bg };

  const overview: Slide = {
    key: "overview",
    name: "Overview",
    ...colours,
    frame: project.stageShot.frame,
    copy: (
      <>
        <small>{project.kind}</small>
        <div className="chapter-copy">
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <div className="actions">
            {project.links.live && (
              <a href={project.links.live} className="pill" target="_blank" rel="noopener noreferrer">
                Visit the live site <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.links.source && (
              <a href={project.links.source} target="_blank" rel="noopener noreferrer">
                Source <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.links.writeup && (
              <a href={project.links.writeup} target="_blank" rel="noopener noreferrer">
                Read how I built it <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.privacyNote && <span className="note">{project.privacyNote}</span>}
          </div>
        </div>
      </>
    ),
    visual: <ShotImage shot={project.stageShot} priority />,
  };

  const chapters: Slide[] = project.sections.map((section, i) => ({
    key: `s${i}`,
    name: section.title,
    ...colours,
    pitch: false,
    bg: section.bg,
    frame: isShot(section.visual) ? section.visual.frame : "panel",
    copy: (
      <>
        <small>
          {project.name} / {section.title}
        </small>
        <div className="chapter-copy">
          <h2>{section.title}</h2>
          {section.body.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
          {section.link && (
            <div className="actions">
              <a href={section.link.href} target="_blank" rel="noopener noreferrer">
                {section.link.label} <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </>
    ),
    visual: isShot(section.visual) ? <ShotImage shot={section.visual} /> : <PointList points={section.visual} />,
  }));

  return (
    <div className="shell" id="top">
      <SiteHeader current="work" />
      <main>
        <StageDeck
          heading={project.name}
          intro={
            <>
              {project.role}
              <br />
              <span className="muted">{project.stack}</span>
            </>
          }
          label={`${project.name} case study`}
          slides={[overview, ...chapters]}
          lead={
            <Link href={`/?p=${project.slug}`} className="deck-home" aria-label="All projects" title="All projects">
              <SquaresFour aria-hidden="true" />
            </Link>
          }
          aside={
            <Link href={`/work/${next.slug}`} className="next-link">
              Next: {next.name} <ArrowRight aria-hidden="true" />
            </Link>
          }
        />
      </main>
      <SiteFooter />
    </div>
  );
}
