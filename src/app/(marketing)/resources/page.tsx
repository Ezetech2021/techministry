import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHero, SectionHead } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { guides, posts } from "@/content/resources";

export const metadata: Metadata = { title: "Resources", description: "Guides, videos, articles, and free tools for church websites." };

const categories = [
  ["Guides", "/guides", "Practical guides and checklists."],
  ["Videos", "/videos", "Short walkthroughs of the platform."],
  ["Blog", "/blog", "Ideas for ministry online."],
  ["Help center", "/help-center", "Answers to common questions."],
  ["Domain checker", "/domains", "See if a web address is available."],
  ["Support", "/support", "Get help from our team."],
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Help for your ministry online" lead="Guides, videos, and tools to get more from your website.">
        <form action="/help-center" className="search" style={{ marginTop: 20 }}>
          <label htmlFor="q" className="sr-only">Search the help center</label>
          <input id="q" name="q" placeholder="Search for answers" />
          <button className="btn btn-primary">Search</button>
        </form>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="grid grid-3">{categories.map(([t, h, d]) => <Link key={h} href={h} className="card card-link"><h3>{t}</h3><p>{d}</p></Link>)}</div>
        </div>
      </section>
      <section className="section alt">
        <div className="container split">
          <div>
            <div className="eyebrow">Free guide</div>
            <h2>{guides[0].title}</h2>
            <p className="lead">{guides[0].summary}</p>
          </div>
          <div className="card"><Suspense><LeadForm kind="guide" hidden={{ guide: guides[0].slug }} /></Suspense></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Latest from the blog" />
          <div className="grid grid-3">{posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-link"><h3>{p.title}</h3><p>{p.excerpt}</p></Link>)}</div>
        </div>
      </section>
      <section className="section dark">
        <div className="container split">
          <div><h2>Get ministry ideas by email</h2><p className="lead">One short email a month. Unsubscribe any time.</p></div>
          <Suspense><LeadForm kind="newsletter" inline /></Suspense>
        </div>
      </section>
    </>
  );
}
