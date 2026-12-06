import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, PlanGrid, SectionHead } from "@/components/Blocks";

export const metadata: Metadata = { title: "Church marketing and growth", description: "Search, ads, Google Ad Grants, email, and social media for churches and ministries." };

const services = [
  ["Search and AI answers", "Show up when people search for a church, and in AI-generated answers."],
  ["Ads and Ad Grants", "Search and social ads, plus free Google Ad Grants for eligible nonprofits."],
  ["Social media", "A steady calendar of posts that sound like you."],
  ["Content", "Blog posts, pages, and sermon summaries that bring in visitors."],
  ["Email", "Newsletters and automatic welcome emails for new guests."],
  ["Reporting", "A clear monthly report on what's working."],
];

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
          <div className="grid grid-3">{services.map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}</div>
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
