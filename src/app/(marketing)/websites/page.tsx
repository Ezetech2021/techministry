import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CtaBand, Faq, PageHero, SectionHead } from "@/components/Blocks";
import { DesignGallery } from "@/components/DesignGallery";
import { Shelf } from "@/components/Shelf";
import { Tabs } from "@/components/Tabs";
import { designTabs } from "@/content/shelves";
import { audiences, websiteFaqs } from "@/content/marketing";

export const metadata: Metadata = { title: "Church and ministry website designs", description: "Browse TechMinistry starter designs for churches, ministries, nonprofits, and schools." };

const includes = [
  ["Works on every phone", "Designed mobile-first and tested on phones, tablets, and desktops."],
  ["Your brand", "Your logo, colors, fonts, and photos throughout."],
  ["Fast pages", "Optimized images and global delivery keep pages quick."],
  ["Accessible", "Built to WCAG guidelines for contrast, headings, and keyboards."],
];

export default function WebsitesPage() {
  return (
    <>
      <PageHero eyebrow="Websites" title="Websites designed around your mission" lead="Pick a starting design. We rebuild it around your church, with no upfront design cost.">
        <div className="btn-row"><Link href="/consultation" className="btn btn-primary">Book a consultation</Link></div>
      </PageHero>
      <section className="section">
        <div className="container">
          <SectionHead title="Made for your kind of organization" />
          <Tabs
            tabs={Object.entries(audiences).map(([slug, a]) => ({
              label: a.label,
              content: (
                <div className="card split">
                  <div>
                    <h3>{a.title}</h3>
                    <p>{a.intro}</p>
                    <Link href={`/${slug}`} className="btn btn-secondary">Learn more</Link>
                  </div>
                  <ul className="checklist">{a.features.map(([t]) => <li key={t}>{t}</li>)}</ul>
                </div>
              ),
            }))}
          />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead title="Every website includes" />
          <div className="grid grid-4">{includes.map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Starting designs" lead="Swipe through designs for each kind of organization." />
          <Shelf label="Design categories" tabs={designTabs} />
        </div>
      </section>
      <section className="section alt" id="designs">
        <div className="container">
          <SectionHead title="Browse designs" lead="Choose a design to see a full-page preview." />
          <Suspense><DesignGallery /></Suspense>
        </div>
      </section>
      <section className="section"><div className="container"><SectionHead center title="Website questions" /><Faq items={websiteFaqs} /></div></section>
      <CtaBand title="Let's design your website" />
    </>
  );
}
