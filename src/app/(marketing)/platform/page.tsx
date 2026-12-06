import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { platformModules } from "@/content/marketing";

export const metadata: Metadata = { title: "The TechMinistry platform", description: "Pages, sermons, giving, events, people, courses, outreach, and hosting in one church platform." };

const integrations = [
  ["Payments", "Card and bank payments through a leading payments provider."],
  ["Video", "YouTube, Vimeo, and livestream embeds."],
  ["Maps", "Directions to your building and events."],
  ["Automation", "Send new sign-ups and gifts to Zapier, Make, or n8n."],
];

export default function PlatformPage() {
  return (
    <>
      <PageHero eyebrow="The platform" title="Everything your ministry needs online, in one place" lead="Every plan includes all eight modules. No add-ons to license.">
        <div className="btn-row"><Link href="/consultation" className="btn btn-primary">See a demo</Link><Link href="/pricing" className="btn btn-secondary">Compare plans</Link></div>
      </PageHero>
      <section className="section">
        <div className="container">
          <SectionHead title="Eight modules, one login" />
          <div className="grid grid-4">
            {platformModules.map((m) => <a key={m.id} href={`#${m.id}`} className="card card-link"><h3>{m.name}</h3><p>{m.short}</p></a>)}
          </div>
        </div>
      </section>
      {platformModules.map((m, i) => (
        <section key={m.id} id={m.id} className={`section${i % 2 === 0 ? " alt" : ""}`}>
          <div className="container split">
            <div><h2>{m.name}</h2><p className="lead">{m.short}</p><p><strong>Why it matters:</strong> {m.payoff}</p></div>
            <ul className="checklist card">{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </section>
      ))}
      <section className="section">
        <div className="container">
          <SectionHead title="Works with the tools you use" />
          <div className="grid grid-4">{integrations.map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <CtaBand title="Want to see the platform?" primary={{ href: "/consultation", label: "Book a demo" }} />
    </>
  );
}
