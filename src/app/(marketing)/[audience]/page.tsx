import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero, SectionHead } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { audiences, type AudienceSlug } from "@/content/marketing";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(audiences).map((audience) => ({ audience }));

type Props = { params: Promise<{ audience: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = audiences[(await params).audience as AudienceSlug];
  return a ? { title: a.title, description: a.intro } : {};
}

export default async function AudiencePage({ params }: Props) {
  const a = audiences[(await params).audience as AudienceSlug];
  if (!a) notFound();
  return (
    <>
      <PageHero eyebrow={`Websites for ${a.label.toLowerCase()}`} title={a.title} lead={`${a.intro} No upfront design cost.`} />
      <section className="section">
        <div className="container">
          <SectionHead title="What you get" />
          <div className="grid grid-4">{a.features.map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section alt" id="consultation">
        <div className="container split">
          <div><h2>Book your free consultation</h2><p className="lead">We'll talk through your goals, show you the platform, and recommend a plan.</p></div>
          <div className="card"><Suspense><LeadForm kind="consultation" /></Suspense></div>
        </div>
      </section>
    </>
  );
}
