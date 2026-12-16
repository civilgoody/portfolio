import Image from "next/image";
import type { ReactNode } from "react";
import type { Point, Shot } from "@/lib/projects";

export function ShotImage({ shot, priority }: { shot: Shot; priority?: boolean }) {
  return (
    <Image
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      sizes={shot.frame === "phone" ? "(max-width: 720px) 60vw, 22vw" : "(max-width: 720px) 95vw, 62vw"}
      priority={priority}
    />
  );
}

/** A fact list that sits straight on the stage, with hairlines between rows. */
export function PointList({ points }: { points: { label: ReactNode; value: ReactNode; key?: string }[] }) {
  return (
    <dl className="points" data-dense={points.length > 4 ? "" : undefined}>
      {points.map((p, i) => (
        <div key={p.key ?? i}>
          <dt>{p.label}</dt>
          <dd>{p.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function isShot(visual: Shot | Point[]): visual is Shot {
  return !Array.isArray(visual);
}
