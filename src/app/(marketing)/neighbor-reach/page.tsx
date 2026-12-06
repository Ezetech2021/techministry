import type { Metadata } from "next";
import { Suspense } from "react";
import { Faq, PageHero, SectionHead } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = { title: "Neighbor Reach: local ads that invite families to church", description: "Done-for-you local social media ads that help families near your church find you." };

const steps = [
  ["Tell us about your church", "Service times, location, and what makes a first visit special."],
  ["We build the campaign", "Ads, audience, and a welcome page, all set up by our team."],
  ["Families plan a visit", "You get an alert each time someone signs up to visit."],
];

const faqs = [
  ["Who is Neighbor Reach for?", "Churches with regular weekend services that want more first-time guests from their local area."],
  ["Is ad spend included?", "Ad spend is paid to the ad network. We'll recommend a budget based on your area and goals."],
  ["Do I need a TechMinistry website?", "No, but it works best with one, because the welcome page and visit sign-ups are built in."],
  ["How soon will we see guests?", "Most churches see their first visit sign-ups within a few weeks of launch."],
] as const;

export default function NeighborReachPage() {
  return (
    <>
      <PageHero eyebrow="Growth" title="Help families near you find your church" lead="Neighbor Reach runs local social media ads that invite people in your community to plan a visit." />
      <section className="section">
        <div className="container">
          <SectionHead title="How it works" />
          <div className="grid grid-3">{steps.map(([t, d], i) => <div key={t} className="card"><div className="icon">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section alt" id="sign-up">
        <div className="container split">
          <div>
            <h2>See if Neighbor Reach fits your church</h2>
            <p className="lead">Tell us a little about your church and we'll follow up with a plan and a suggested budget.</p>
          </div>
          <div className="card"><Suspense><LeadForm kind="neighbor-reach" /></Suspense></div>
        </div>
      </section>
      <section className="section"><div className="container"><SectionHead center title="Questions" /><Faq items={faqs} /></div></section>
    </>
  );
}
