import Link from "next/link";
import { CtaBand, PlanGrid, SectionHead } from "@/components/Blocks";
import { Shelf } from "@/components/Shelf";
import { homeTabs } from "@/content/shelves";
import { reviews, stats } from "@/content/marketing";

const benefits = [
  ["Easy to find", "Pages built for search, so people nearby find you when they look for a church."],
  ["Connected people", "Events, groups, and messages live together, with no extra plugins."],
  ["Simple giving", "Secure one-time and recurring gifts that take seconds."],
  ["Sermons all week", "A sermon library that keeps Sunday's message going all week."],
  ["Easy for volunteers", "Editing anyone on your team can learn in an afternoon."],
  ["Grows with you", "The same platform works for 50 people or 5,000."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">Church and ministry websites</div>
          <h1>A website that welcomes people in, with <span className="accent-word">no upfront design cost</span>.</h1>
          <p className="lead">TechMinistry designs, builds, and hosts your website, with giving, events, and sermons built in. You choose a monthly plan and get back to ministry.</p>
          <div className="btn-row">
            <Link href="/pricing" className="btn btn-primary">See plans</Link>
            <Link href="/consultation" className="btn btn-secondary">Book a consultation</Link>
          </div>
          <p className="hero-note">$0 upfront. Your plan covers the design and build.</p>
        </div>
      </section>

      <section className="section tight">
        <div className="container stats">
          {stats.map(([n, l]) => (
            <div key={l} className="stat"><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <div className="eyebrow">How it works</div>
            <h2>We cover the design. You cover the mission.</h2>
            <p className="lead">Many agencies ask for thousands of dollars before a site goes live. With TechMinistry, the design and build are part of your monthly plan.</p>
            <Link href="/pricing" className="btn btn-primary">Compare plans</Link>
          </div>
          <ol className="card" style={{ margin: 0, paddingLeft: 44 }}>
            <li><strong>Pick a plan</strong> and pay your first month.</li>
            <li><strong>Kickoff call</strong> to gather your content and goals.</li>
            <li><strong>Design and review</strong> until it feels like your church.</li>
            <li><strong>Launch</strong> on your own domain, usually in 3 to 6 weeks.</li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Included in every plan" title="Built for the way ministries really work" />
          <div className="grid grid-3">
            {benefits.map(([t, d], i) => (
              <div key={t} className="card"><div className="icon">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Explore" title="Everything in one place" lead="Designs, platform tools, plans, and resources. Pick a tab to look around." />
          <Shelf label="Explore TechMinistry" tabs={homeTabs} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead center eyebrow="Pricing" title="Start small, grow when you're ready" lead="Begin with a self-managed site, hand it to us when you want, and add marketing later." />
          <PlanGrid group="website" />
          <p className="center" style={{ marginTop: 24 }}><Link href="/pricing">Compare all five plans →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center title="What ministries say" />
          <div className="grid grid-3">
            {reviews.map((r) => (
              <blockquote key={r.name} className="card quote" style={{ margin: 0 }}>
                “{r.quote}”
                <footer>{r.name}, {r.org}{r.sample && <span className="sample-tag">Sample</span>}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to welcome more people online?" lead="Book a free consultation and we'll walk through your goals and how the no-upfront-cost plan works." />
    </>
  );
}
