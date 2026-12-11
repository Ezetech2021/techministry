import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/Blocks";
import { site } from "@/config/site";
import { values } from "@/content/marketing";

export const metadata: Metadata = { title: "About TechMinistry", description: "Why TechMinistry exists and the people behind it." };

const founder = {
  name: "Ifeanyi Eze",
  role: "Founder and Head of Operations",
  photo: "/team/ifeanyi-eze-portrait.jpg",
  bio: [
    "Ifeanyi started TechMinistry with a simple conviction: no church should miss the chance to welcome someone because its website was out of date, hard to use, or too expensive to fix.",
    "As founder and head of operations, he leads every church relationship from the first conversation to launch day and beyond. Pastors and ministry leaders get a partner who listens first, explains things plainly, and treats their mission with the care it deserves.",
  ],
};

const icons: Record<string, string> = {
  "Service first": "M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6.4 5.3 5.3 0 0 1 21.3 12C19 16.6 12 21 12 21z",
  "Plain language": "M4 5h16v11H8l-4 4zM8 9h8M8 12h5",
  Stewardship: "M12 3v18M17 7.5C17 5.6 14.8 4.5 12 4.5S7 5.6 7 7.5s2 2.8 5 3.5 5 1.6 5 3.5-2.2 3-5 3-5-1.1-5-3",
  Reliability: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
};
const Ic = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden><path d={d} /></svg>;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Technology in service of ministry" lead="TechMinistry helps churches and ministries reach more people online, without the cost and stress of building it themselves." />

      <section className="section">
        <div className="container about-story">
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Built with a simple mission</h2>
            <p>Many churches know their website matters, yet few have the time, budget or staff to keep one current. TechMinistry was started to close that gap: a well-designed site for every church, with <strong>no upfront design cost</strong>, and a team that keeps it running.</p>
            <p>We build, host and support websites for churches, ministries and nonprofits, so leaders can focus on the people they serve.</p>
            {founder.bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <figure className="about-photo">
            <Image src={founder.photo} alt={`Portrait of ${founder.name}`} width={767} height={959} sizes="(max-width: 860px) 90vw, 440px" priority />
            <figcaption className="about-badge"><strong>{founder.name}</strong><span>{founder.role}</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="about-mission">
            <span className="about-ic"><Ic d="M12 2l2.4 6.9H21l-5.6 4.2 2.1 6.9L12 15.8 6.5 20l2.1-6.9L3 8.9h6.6z" /></span>
            <h2>Our mission</h2>
            <p>To give every ministry a website that welcomes people in and frees leaders to focus on people, not technology.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center title="What we believe" lead="The values that guide everything we do." />
          <div className="grid grid-4">
            {values.map(([t, d]) => (
              <div key={t} className="card about-value"><span className="about-ic"><Ic d={icons[t] ?? icons.Reliability} /></span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="team">
        <div className="container">
          <SectionHead center title="The team behind TechMinistry" />
          <div className="about-team">
            <article className="card about-member">
              <Image src={founder.photo} alt="" width={767} height={959} sizes="300px" />
              <div><h3 id="team">{founder.name}</h3><p>{founder.role}</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card about-contact">
            <div>
              <h2>Talk with us</h2>
              <p>Questions about a new website or your current plan? We're glad to help.</p>
            </div>
            <ul>
              <li><span className="about-ic"><Ic d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></span><div><strong>Phone</strong><a href={`tel:${site.salesPhone.replace(/\D/g, "")}`}>{site.salesPhone}</a></div></li>
              <li><span className="about-ic"><Ic d="M3 6h18v12H3zM3 7l9 6 9-6" /></span><div><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></div></li>
              <li><span className="about-ic"><Ic d="M4 6h16v13H4zM4 10h16M8 3v4M16 3v4" /></span><div><strong>Consultations</strong><Link href="/consultation">Book a time that suits you</Link></div></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section dark about-cta">
        <div className="container center">
          <h2>Ready to partner with us?</h2>
          <p className="lead">Let's talk about how we can help your ministry reach more people online.</p>
          <div className="btn-row"><Link href="/consultation" className="btn btn-primary">Book a consultation</Link><Link href="/pricing" className="btn btn-secondary">See our plans</Link></div>
        </div>
      </section>
    </>
  );
}
