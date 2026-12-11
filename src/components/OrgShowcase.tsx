"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { DesignThumb } from "@/components/DesignThumb";
import { PillTabs } from "@/components/PillTabs";
import { audiences, designs, type DesignCategory } from "@/content/marketing";

const category: Record<string, DesignCategory> = {
  "church-websites": "church",
  "ministry-websites": "ministry",
  "author-websites": "ministry",
  "nonprofit-websites": "nonprofit",
};

const paths: Record<string, string> = {
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  give: "M3 13h4l3 3h4a2 2 0 0 0 0-4h-3M7 13V9a5 5 0 0 1 10 0v1",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M21 20a6 6 0 0 0-4-5.6",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z",
};
const iconFor = (t: string) => {
  const s = t.toLowerCase();
  if (/sermon|teaching|media|podcast/.test(s)) return "mic";
  if (/event|calendar|visit|speaking/.test(s)) return "cal";
  if (/giv|donat|support|shop/.test(s)) return "give";
  if (/group|volunteer|people/.test(s)) return "people";
  if (/course|book|blog|library/.test(s)) return "book";
  if (/impact|grant|report/.test(s)) return "chart";
  if (/email|newsletter/.test(s)) return "mail";
  return "star";
};
function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden><path d={paths[name]} /></svg>;
}

// "Made for your kind of organization": pill tabs swap a panel of features and a framed design preview.
export function OrgShowcase() {
  const entries = Object.entries(audiences);
  const [active, setActive] = useState(0);
  const id = useId();
  const [slug, a] = entries[active];
  const cat = category[slug] ?? "church";
  const design = designs.find((d) => d.category === cat) ?? designs[0];
  const feats = a.features.slice(0, 3);

  return (
    <div className="org">
      <PillTabs center labels={entries.map(([, x]) => x.label)} active={active} onChange={setActive} label="Organization types" idBase={id} />
      <div className="org-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} key={slug}>
        <div className="org-copy">
          <h3>{a.title}</h3>
          <p className="org-intro">{a.intro}</p>
          <ul className="org-feats">
            {feats.map(([t, d]) => (
              <li key={t}><span className="org-ic"><Icon name={iconFor(t)} /></span><div><strong>{t}</strong><span>{d}</span></div></li>
            ))}
          </ul>
          <div className="btn-row">
            <Link href={`/websites?type=${cat}#designs`} scroll={false} className="btn btn-primary" onClick={() => setTimeout(() => document.getElementById("designs")?.scrollIntoView({ behavior: "smooth" }), 50)}>
              See {cat} designs
            </Link>
            <Link href={`/${slug}`} className="btn btn-secondary">Learn more</Link>
          </div>
        </div>
        <div className="org-visual">
          <div className="org-frame">
            <div className="org-bar" aria-hidden><i /><i /><i /></div>
            <DesignThumb d={design} />
          </div>
          {[feats[0], feats[2] ?? feats[1]].map(([t], i) => (
            <div key={t} className={`org-badge b${i}`} aria-hidden>
              <span className="org-ic"><Icon name={iconFor(t)} /></span>
              <div><strong>{t}</strong><span>Included</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
