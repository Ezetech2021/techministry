import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero, SectionHead } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { jobs } from "@/content/marketing";

export const metadata: Metadata = { title: "Careers", description: "Join the TechMinistry team." };

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Serve ministries with your skills" lead="We're a remote team helping churches thrive online." />
      <section className="section">
        <div className="container">
          <SectionHead title="Open positions" />
          <div className="grid grid-2">{jobs.map((j) => <div key={j.title} className="card"><h3>{j.title}</h3><p className="form-note">{j.type}</p></div>)}</div>
        </div>
      </section>
      <section className="section alt">
        <div className="container split">
          <div><h2>Apply now</h2><p className="lead">Tell us about yourself and share a link to your resume or portfolio.</p></div>
          <div className="card"><Suspense><LeadForm kind="careers" /></Suspense></div>
        </div>
      </section>
    </>
  );
}
