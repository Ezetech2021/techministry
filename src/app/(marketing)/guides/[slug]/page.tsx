import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/content/resources";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).slug;
  const g = guides.find((x) => x.slug === key);
  return g ? { title: g.title, description: g.summary } : {};
}

export default async function GuidePage({ params }: Props) {
  const key = (await params).slug;
  const g = guides.find((x) => x.slug === key);
  if (!g) notFound();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs"><Link href="/guides">Guides</Link></div>
          <h1>{g.title}</h1>
          <p className="lead">{g.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>The full text of this guide is coming soon. In the meantime, <Link href="/consultation">book a consultation</Link> and we'll walk you through it.</p>
        </div>
      </section>
    </>
  );
}
