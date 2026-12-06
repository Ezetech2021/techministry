import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { values } from "@/content/marketing";

export const metadata: Metadata = { title: "About TechMinistry", description: "Why TechMinistry exists and the people behind it." };

// PLACEHOLDER team and story. Replace with real names, photos, and history.
const team = [
  { name: "Oliver", role: "Founder" },
  { name: "Team member", role: "Role to be added" },
  { name: "Team member", role: "Role to be added" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Technology in service of ministry" lead="TechMinistry helps churches and ministries reach more people online, without the cost and stress of building it themselves." />
      <section className="section">
        <div className="container split">
          <div>
            <h2>Our story</h2>
            <p>Placeholder: tell the story of why TechMinistry started, who it serves, and what you hope every church gains from working with you.</p>
          </div>
          <div className="card"><h3>Our mission</h3><p>To give every ministry a website that welcomes people in and frees leaders to focus on people, not technology.</p></div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead title="What we value" />
          <div className="grid grid-4">{values.map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Our team" />
          <div className="grid grid-3">
            {team.map((m, i) => (
              <div key={i} className="card center">
                <div aria-hidden="true" style={{ width: 88, height: 88, borderRadius: "50%", background: "var(--brand-tint)", margin: "0 auto 14px", display: "grid", placeItems: "center", fontWeight: 800, color: "var(--brand)", fontSize: "1.6rem" }}>{m.name[0]}</div>
                <h3>{m.name}</h3>
                <p className="form-note">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Let's work together" />
    </>
  );
}
