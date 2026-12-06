import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";
import { posts } from "@/content/resources";

export const metadata: Metadata = { title: "Blog", description: "Ideas and practical advice for church and ministry websites." };

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Ideas for ministry online" />
      <section className="section">
        <div className="container grid grid-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-link">
              <div className="form-note">{fmt(p.date)}</div>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
