import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Blocks";
import { site } from "@/config/site";
import { posts } from "@/content/resources";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).slug;
  const p = posts.find((x) => x.slug === key);
  return p ? { title: p.title, description: p.excerpt, openGraph: { type: "article", publishedTime: p.date } } : {};
}

export default async function PostPage({ params }: Props) {
  const key = (await params).slug;
  const p = posts.find((x) => x.slug === key);
  if (!p) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, datePublished: p.date, publisher: { "@type": "Organization", name: site.name } };
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs"><Link href="/blog">Blog</Link></div>
          <h1>{p.title}</h1>
          <p className="lead">{p.excerpt}</p>
        </div>
      </section>
      <article className="section">
        <div className="container prose">{p.body.map((para, i) => <p key={i}>{para}</p>)}</div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </article>
      <CtaBand title="Want a website that does this for you?" />
    </>
  );
}
