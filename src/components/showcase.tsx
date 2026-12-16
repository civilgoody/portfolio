import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { StageDeck, type Slide } from "./stage-deck";
import { ShotImage } from "./stage-visual";

export function Showcase({ projects }: { projects: Project[] }) {
  const slides: Slide[] = projects.map((project, i) => ({
    key: project.slug,
    name: project.name,
    stage: project.stage,
    tint: project.tint,
    pitch: project.pitch,
    bg: project.bg,
    frame: project.stageShot.frame,
    copy: (
      <>
        <small>{project.kind}</small>
        <div>
          <h2>{project.name}</h2>
          <p>{project.pitchLine}</p>
          <div className="actions">
            <Link href={`/work/${project.slug}`} className="pill">
              Read the case study
            </Link>
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                Live site <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </>
    ),
    visual: <ShotImage shot={project.stageShot} priority={i === 0} />,
  }));

  return (
    <StageDeck
      heading="Things I’ve built"
      intro="I’m a full-stack engineer with four years of frontend experience. I build web apps with React, Next.js and TypeScript."
      label="Projects"
      slides={slides}
    />
  );
}
