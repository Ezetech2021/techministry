import type { Metadata } from "next";
import { Suspense } from "react";
import { Faq, PageHero, SectionHead } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = { title: "Book a free consultation", description: "Talk with TechMinistry about your church or ministry website." };

const expect = [
  ["Pick a time", "We'll call at the time that suits you best."],
  ["Meet a specialist", "Someone who works with churches every day."],
  ["See the platform", "A short tour of the parts that matter to you."],
  ["Get a recommendation", "A plan that fits your goals and budget."],
];

const faqs = [
  ["How long is the consultation?", "About 30 minutes."],
  ["Is there any obligation?", "No. The consultation is free and there is no pressure to sign up."],
  ["Who should join?", "Whoever makes website decisions, such as a pastor, administrator, or communications lead."],
] as const;

export default function ConsultationPage() {
  return (
    <>
      <PageHero eyebrow="Free consultation" title="Let's talk about what your ministry needs online" />
      <section className="section">
        <div className="container split">
          <div className="card"><h2 style={{ fontSize: "1.5rem" }}>Request your consultation</h2><Suspense><LeadForm kind="consultation" /></Suspense></div>
          <div>
            <SectionHead title="What to expect" />
            <ol>{expect.map(([t, d]) => <li key={t} style={{ marginBottom: 10 }}><strong>{t}.</strong> {d}</li>)}</ol>
          </div>
        </div>
      </section>
      <section className="section alt"><div className="container"><SectionHead center title="Common questions" /><Faq items={faqs} /></div></section>
    </>
  );
}
