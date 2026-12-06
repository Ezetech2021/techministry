import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/Blocks";
import { supportTiers } from "@/content/marketing";
import { helpTopics } from "@/content/resources";

export const metadata: Metadata = { title: "Support", description: "Get help with your TechMinistry website." };

export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title="How can we help?">
        <form action="/help-center" className="search" style={{ marginTop: 20 }}>
          <label htmlFor="sq" className="sr-only">Search the help center</label>
          <input id="sq" name="q" placeholder="Search for answers" />
          <button className="btn btn-primary">Search</button>
        </form>
      </PageHero>
      <section className="section">
        <div className="container grid grid-2">
          <div className="card"><h3>Submit a support request</h3><p>Clients can open a request from the client portal and follow every reply.</p><Link href="/sign-in" className="btn btn-primary">Sign in to the portal</Link></div>
          <div className="card"><h3>Help center</h3><p>Step-by-step answers to common questions.</p><Link href="/help-center" className="btn btn-secondary">Browse articles</Link></div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead title="Support included with every plan" />
          <div className="grid grid-3">{supportTiers.map((t) => <div key={t.name} className="card"><h3>{t.name}</h3><p className="form-note">{t.plan}</p><p>{t.detail}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Help topics" />
          <div className="grid grid-4">{helpTopics.map((t) => <Link key={t.slug} href={`/help-center/${t.slug}`} className="card card-link"><h3>{t.name}</h3><p className="form-note">{t.articles.length} articles</p></Link>)}</div>
        </div>
      </section>
    </>
  );
}
