import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, PlanGrid, SectionHead } from "@/components/Blocks";
import { Shelf } from "@/components/Shelf";
import { growthTabs } from "@/content/shelves";

export const metadata: Metadata = { title: "Church marketing and growth", description: "Search, ads, Google Ad Grants, email, and social media for churches and ministries." };

export default function GrowthPage() {
  return (
    <>
      <PageHero eyebrow="Growth" title="Help more people find your ministry" lead="Marketing services built on top of your TechMinistry website." />
      <section className="section">
        <div className="container">
          <SectionHead title="Growth plans" />
          <PlanGrid group="growth" />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead title="What we do" />
          <Shelf label="Growth" tabs={growthTabs} />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Local outreach</div>
            <h2>Neighbor Reach</h2>
            <p className="lead">Local social media ads that invite families near your church to visit, set up and run by our team.</p>
            <Link href="/neighbor-reach" className="btn btn-primary">Learn about Neighbor Reach</Link>
          </div>
          <div className="card">
            <h3>Free search ads for nonprofits</h3>
            <p>Eligible nonprofits can receive free Google search ads every month through the Google Ad Grants program. We help you apply and manage the account.</p>
          </div>
        </div>
      </section>
      <CtaBand title="Ready to grow your reach?" />
    </>
  );
}
