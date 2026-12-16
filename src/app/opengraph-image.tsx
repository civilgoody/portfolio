import { ImageResponse } from "next/og";

export const alt = "Goodluck Lawani, full-stack engineer. Things I've built.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STAGES = ["#243cff", "#00634d", "#913d24", "#6b378a"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#070a10",
          color: "#f3f5f8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 600 }}>
          <div style={{ display: "flex", gap: 7, transform: "skewX(-22deg)" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 9, height: 30, background: "#0090f1" }} />
            ))}
          </div>
          Goodluck Lawani
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>
            Things I’ve built<span style={{ color: "#0090f1" }}>.</span>
          </div>
          <div style={{ fontSize: 34, color: "#b7bcc6" }}>Full-stack engineer. React, Next.js and TypeScript.</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {STAGES.map((c) => (
            <div key={c} style={{ flex: 1, height: 16, borderRadius: 8, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
