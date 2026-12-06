import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/Blocks";
import { reviews } from "@/content/marketing";

export const metadata: Metadata = { title: "Reviews", description: "What churches and ministries say about TechMinistry." };

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="What ministries say about us" lead="Reviews from the churches and ministries we serve." />
      <section className="section">
        <div className="container grid grid-3">
          {reviews.map((r) => (
            <blockquote key={r.name} className="card quote" style={{ margin: 0 }}>
              “{r.quote}”
              <footer>{r.name}, {r.org}{r.sample && <span className="sample-tag">Sample</span>}</footer>
            </blockquote>
          ))}
        </div>
      </section>
      <CtaBand title="Want results like these?" />
    </>
  );
}
