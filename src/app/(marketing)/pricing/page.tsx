import type { Metadata } from "next";
import { CompareFootnote, CompareTable, CtaBand, Faq, PageHero, PlanGrid, SectionHead } from "@/components/Blocks";
import { pricingFaqs } from "@/content/marketing";

export const metadata: Metadata = { title: "Plans and pricing", description: "Church website plans with no upfront design cost, from self-managed websites to full marketing support." };

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="$0 upfront design" title="Simple plans for every ministry" lead="Your monthly plan covers the design and build of your website, so there is nothing large to pay before launch." />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Website plans" title="Start with a TechMinistry website" lead="Every plan includes the full platform, hosting, and support." />
          <PlanGrid group="website" />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Growth plans" title="Add marketing to reach more people" lead="Everything in Thrive, plus search, ads, and content to grow your reach." />
          <PlanGrid group="growth" />
          <p className="form-note" style={{ marginTop: 18 }}>Ad spend is not included in any plan. It is paid directly to each ad network.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Compare all plans" />
          <CompareTable />
          <CompareFootnote />
        </div>
      </section>
      <section className="section alt"><div className="container"><SectionHead center title="Pricing questions" /><Faq items={pricingFaqs} /></div></section>
      <CtaBand title="Not sure which plan fits?" lead="Tell us about your ministry and we'll recommend one." />
    </>
  );
}
