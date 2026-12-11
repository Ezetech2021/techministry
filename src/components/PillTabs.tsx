"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Pill-shaped tab bar with a dark fill that slides to the active tab. Arrow keys, Home and End move between tabs.
export function PillTabs({ labels, active, onChange, label, idBase, center = false }: {
  labels: string[];
  active: number;
  onChange: (i: number) => void;
  label: string;
  idBase: string;
  center?: boolean;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useIsoLayout(() => {
    const measure = () => {
      const b = refs.current[active];
      if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const go = (i: number) => {
    const n = (i + labels.length) % labels.length;
    onChange(n);
    refs.current[n]?.focus();
    refs.current[n]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div className={`shelf-tabs-wrap${center ? " center" : ""}`}>
      <div className="shelf-tabs" role="tablist" aria-label={label}>
        <span className="shelf-pill" aria-hidden style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />
        {labels.map((t, i) => (
          <button
            key={t}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`${idBase}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${idBase}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => onChange(i)}
            onKeyDown={(e) => {
              const k = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: labels.length - 1 }[e.key];
              if (k !== undefined) { e.preventDefault(); go(k); }
            }}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
