import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { values } from "@/content/marketing";

export const metadata: Metadata = { title: "About TechMinistry", description: "Why TechMinistry exists and the people behind it." };

const founder = {
  name: "Ifeanyi Eze",
  role: "Founder and Head of Operations",
  photo: "/team/ifeanyi-eze.jpg",
  bio: [
    "Ifeanyi started TechMinistry with a simple conviction: no church should miss the chance to welcome someone because its website was out of date, hard to use, or too expensive to fix.",
    "As founder and head of operations, he leads every church relationship from the first conversation to launch day and beyond. Pastors and ministry leaders get a partner who listens first, explains things plainly, and treats their mission with the care it deserves.",
    "His goal is for every church TechMinistry serves to spend less time on technology and more time with people.",
  ],
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Technology in service of ministry" lead="TechMinistry helps churches and ministries reach more people online, without the cost and stress of building it themselves." />
      <section className="section">
        <div className="container split">
          <div>
            <h2>Our story</h2>
            <p>Many churches know their website matters, yet few have the time, budget or staff to keep one current. TechMinistry was started to close that gap: a well-designed site for every church, with no upfront design cost, and a team that keeps it running.</p>
            <p>We build, host and support websites for churches, ministries and nonprofits, so leaders can focus on the people they serve.</p>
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
      <section className="section" aria-labelledby="founder">
        <div className="container founder">
          <div className="founder-photo">
            <Image src={founder.photo} alt={`Portrait of ${founder.name}`} width={600} height={750} sizes="(max-width: 760px) 80vw, 360px" />
          </div>
          <div>
            <p className="eyebrow">Meet the founder</p>
            <h2 id="founder">{founder.name}</h2>
            <p className="founder-role">{founder.role}</p>
            {founder.bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>
      <CtaBand title="Let's work together" />
    </>
  );
}
