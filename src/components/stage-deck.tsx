"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

export type Slide = {
  key: string;
  name: string;
  /** Stage colour. White text on it must pass WCAG AA. */
  stage: string;
  /** Lighter tint for accents on the dark page. */
  tint: string;
  pitch?: boolean;
  /** Background image for the stage, crossfaded between slides. */
  bg?: string;
  copy: ReactNode;
  visual: ReactNode;
  /** desktop/phone: a tilted screenshot. panel: a list that sits on the stage. */
  frame: "desktop" | "phone" | "panel";
};

type Props = {
  heading: string;
  intro: ReactNode;
  label: string;
  slides: Slide[];
  /** Extra content at the end of the switcher row, such as a link to the next page. */
  aside?: ReactNode;
  /** Content at the start of the switcher row, such as a way back to all projects. */
  lead?: ReactNode;
};

/** The Showcase layout: a heading, one coloured stage and a switcher, all in one view. */
export function StageDeck({ heading, intro, label, slides, aside, lead }: Props) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tablist = useRef<HTMLDivElement | null>(null);
  const [fade, setFade] = useState({ left: false, right: false });
  const swipeStart = useRef<number | null>(null);
  const count = slides.length;
  const active = slides[current];
  const many = count > 1;

  const go = useCallback(
    (index: number, focusTab = false) => {
      const next = (index + count) % count;
      setCurrent(next);
      if (focusTab) tabs.current[next]?.focus();
    },
    [count],
  );

  // Open on a specific slide when linked with ?p=<key>, e.g. coming back from a case study.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("p");
    const index = key ? slides.findIndex((s) => s.key === key) : -1;
    if (index > 0) setCurrent(index);
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The tab row never wraps; when it doesn't fit it scrolls sideways and fades at the edge.
  useEffect(() => {
    const list = tablist.current;
    if (!list) return;
    // Fade only the edges that have tabs hidden beyond them.
    const measure = () => {
      const left = list.scrollLeft > 1;
      const right = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
      setFade((f) => (f.left === left && f.right === right ? f : { left, right }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, []);

  // Keep the active tab visible when the tab row scrolls sideways (phones).
  useEffect(() => {
    const tab = tabs.current[current];
    const list = tab?.parentElement;
    if (!tab || !list || list.scrollWidth <= list.clientWidth) return;
    const left = tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [current]);

  // ← and → switch tabs from anywhere on the page, not only when a tab has focus.
  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      setCurrent((c) => (c + (e.key === "ArrowRight" ? 1 : -1) + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  function onTabKey(event: KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: count - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      go(moves[event.key], true);
    }
  }

  return (
    <section className="showcase" aria-labelledby="deck-title" style={{ "--tint": active.tint } as CSSProperties}>
      <div className="intro">
        <h1 id="deck-title">
          {heading}
          <span className="stop">.</span>
        </h1>
        <p>{intro}</p>
      </div>

      <div
        id="stage"
        role={many ? "tabpanel" : undefined}
        aria-labelledby={many ? `tab-${active.key}` : undefined}
        className="stage"
        data-visual={active.frame}
        style={{ "--stage": active.stage } as CSSProperties}
        onPointerDown={(e) => {
          if (many && e.pointerType === "touch") swipeStart.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeStart.current === null) return;
          const dx = e.clientX - swipeStart.current;
          swipeStart.current = null;
          if (Math.abs(dx) > 48) go(current + (dx < 0 ? 1 : -1));
        }}
      >
        {[...new Set(slides.map((s) => s.bg).filter(Boolean))].map((bg) => (
          <Image
            key={bg}
            className="stage-bg"
            src={bg as string}
            alt=""
            fill
            sizes="(max-width: 1320px) 100vw, 1320px"
            data-active={bg === active.bg ? "" : undefined}
            priority={bg === slides[0].bg}
          />
        ))}

        <svg
          className="pitch"
          data-on={active.pitch ? "" : undefined}
          viewBox="0 0 1000 450"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g transform="rotate(-23 620 240)">
            <path d="M880 -200V700" />
            <circle cx="880" cy="255" r="132" />
            <circle cx="880" cy="255" r="4" />
          </g>
        </svg>

        {slides.map((slide, i) => (
          <div
            key={slide.key}
            className="stage-copy"
            data-active={i === current ? "" : undefined}
            inert={i !== current}
          >
            {slide.copy}
          </div>
        ))}

        {slides.map((slide, i) => (
          <div
            key={slide.key}
            className={slide.frame === "panel" ? "stage-panel" : "stage-shot"}
            data-frame={slide.frame}
            data-active={i === current ? "" : undefined}
            data-before={i < current ? "" : undefined}
            aria-hidden={i !== current}
            inert={i !== current}
          >
            {slide.visual}
          </div>
        ))}
      </div>

      {many && (
        <div className="switcher">
          {lead}
          <div
            ref={tablist}
            role="tablist"
            aria-label={label}
            onKeyDown={onTabKey}
            data-fade-left={fade.left ? "" : undefined}
            data-fade-right={fade.right ? "" : undefined}
          >
            {slides.map((slide, i) => (
              <button
                key={slide.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`tab-${slide.key}`}
                type="button"
                role="tab"
                aria-selected={i === current}
                aria-controls="stage"
                tabIndex={i === current ? 0 : -1}
                onClick={() => go(i)}
                style={{ "--tint": slide.tint } as CSSProperties}
              >
                <span aria-hidden="true">0{i + 1}</span>
                {slide.name}
              </button>
            ))}
          </div>
          {aside}
          <div className="arrows">
            <button type="button" aria-label="Previous" onClick={() => go(current - 1)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next" onClick={() => go(current + 1)}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
