"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { DesignThumb } from "@/components/DesignThumb";
import { PillTabs } from "@/components/PillTabs";
import { designs } from "@/content/marketing";

export type ShelfItem = {
  title: string;
  eyebrow?: string;
  meta?: string;
  href: string;
  wide?: boolean;
  design?: string; // name of a starter design to draw
  tone?: [string, string]; // gradient colors for a plain visual
  glyph?: string; // short text shown on a plain visual
  dots?: string[]; // variant colors shown under the visual
};
export type ShelfTab = { label: string; items: ShelfItem[] };

const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Tabbed card shelf: pill tabs swap a horizontally scrolling track of cards.
export function Shelf({ tabs, label }: { tabs: ShelfTab[]; label: string }) {
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: true });
  const id = useId();
  const track = useRef<HTMLDivElement>(null);

  const measureEdges = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);

  useIsoLayout(() => {
    const t = track.current;
    if (t) t.scrollLeft = 0; // each tab starts at its first card
    measureEdges();
  }, [active, measureEdges]);

  useEffect(() => {
    window.addEventListener("resize", measureEdges);
    return () => window.removeEventListener("resize", measureEdges);
  }, [measureEdges]);

  const step = (dir: 1 | -1) => {
    const t = track.current;
    if (t) t.scrollBy({ left: dir * Math.max(t.clientWidth * 0.8, 260), behavior: "smooth" });
  };

  return (
    <div className="shelf">
      {tabs.length > 1 && <PillTabs labels={tabs.map((t) => t.label)} active={active} onChange={setActive} label={label} idBase={id} />}
      <div className="shelf-stage" id={`${id}-panel`} role={tabs.length > 1 ? "tabpanel" : undefined} aria-labelledby={tabs.length > 1 ? `${id}-tab-${active}` : undefined}>
        <div className="shelf-track" ref={track} onScroll={measureEdges} key={active}>
          {tabs[active].items.map((it) => <ShelfCard key={it.title} it={it} />)}
        </div>
        <button type="button" className="shelf-arrow prev" aria-label="Show previous items" hidden={edges.start} onClick={() => step(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="shelf-arrow next" aria-label="Show more items" hidden={edges.end} onClick={() => step(1)}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}

function ShelfCard({ it }: { it: ShelfItem }) {
  const d = it.design ? designs.find((x) => x.name === it.design) : undefined;
  const [a, b] = it.tone ?? ["#1e4d45", "#2f6f63"];
  return (
    <Link href={it.href} className={`shelf-card${it.wide ? " wide" : ""}`}>
      <div className="shelf-visual" style={d ? { background: d.colors[2] } : { background: `linear-gradient(135deg, ${a}, ${b})` }}>
        {d ? <DesignThumb d={d} /> : it.glyph ? <span className="shelf-glyph">{it.glyph}</span> : null}
      </div>
      {it.dots && it.dots.length > 0 && (
        <div className="shelf-dots" aria-hidden>{it.dots.map((c) => <span key={c} style={{ background: c }} />)}</div>
      )}
      <div className="shelf-body">
        {it.eyebrow && <div className="shelf-eyebrow">{it.eyebrow}</div>}
        <h3>{it.title}</h3>
        {it.meta && <p>{it.meta}</p>}
      </div>
    </Link>
  );
}
