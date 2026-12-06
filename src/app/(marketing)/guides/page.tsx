import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHero } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { guides } from "@/content/resources";

export const metadata: Metadata = { title: "Guides", description: "Free guides and checklists for church websites." };

export default function GuidesPage() {
  return (
    <>
      <PageHero eyebrow="Guides" title="Guides for growing ministries" />
      <section className="section">
        <div className="container grid grid-3">
          {guides.map((g) =>
            g.gated ? (
              <div key={g.slug} className="card">
                <div className="eyebrow">Free download</div>
                <h3>{g.title}</h3>
                <p>{g.summary}</p>
                <Suspense><LeadForm kind="guide" hidden={{ guide: g.slug }} /></Suspense>
              </div>
            ) : (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="card card-link"><h3>{g.title}</h3><p>{g.summary}</p></Link>
            ),
          )}
        </div>
      </section>
    </>
  );
}
