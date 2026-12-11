"use client";
import { useState } from "react";

type Review = { quote: string; name: string; org: string; sample?: boolean };

// One large testimonial at a time, with the neighbours peeking in and arrow buttons to step through.
export function QuoteCarousel({ items }: { items: Review[] }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);
  const r = items[i];
  const clean = (q: string) => { const t = q.replace(/^Sample review:\s*/i, ""); return t.charAt(0).toUpperCase() + t.slice(1); };
  const initials = (s: string) => s.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  return (
    <div className="pm-quotes" onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}>
      <div className="pm-quote-stage" aria-live="polite">
        <div className="pm-quote-avatar" aria-hidden="true">{initials(r.name)}</div>
        <figure key={i} className="pm-quote">
          <blockquote>“{clean(r.quote)}”</blockquote>
          <figcaption>
            <strong>{r.name}</strong> · {r.org}
            {r.sample && <span className="pm-sample">Sample</span>}
          </figcaption>
        </figure>
        <div className="pm-quote-peek" aria-hidden="true">{initials(items[(i + 1) % items.length].name)}</div>
      </div>
      <div className="pm-quote-nav">
        <button type="button" className="pm-round" aria-label="Previous review" onClick={() => go(-1)}>‹</button>
        <div className="pm-dots">
          {items.map((_, k) => (
            <button key={k} type="button" aria-label={`Review ${k + 1} of ${items.length}`} aria-current={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)} />
          ))}
        </div>
        <button type="button" className="pm-round" aria-label="Next review" onClick={() => go(1)}>›</button>
      </div>
    </div>
  );
}
