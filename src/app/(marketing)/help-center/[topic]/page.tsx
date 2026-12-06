import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { helpTopics } from "@/content/resources";

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => helpTopics.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).topic;
  const t = helpTopics.find((x) => x.slug === key);
  return t ? { title: `${t.name} help` } : {};
}

export default async function TopicPage({ params }: Props) {
  const key = (await params).topic;
  const t = helpTopics.find((x) => x.slug === key);
  if (!t) notFound();
  return (
    <>
      <section className="page-hero"><div className="container"><div className="crumbs"><Link href="/help-center">Help center</Link></div><h1>{t.name}</h1></div></section>
      <section className="section"><div className="container"><ul>{t.articles.map((a) => <li key={a.slug}><Link href={`/help-center/${t.slug}/${a.slug}`}>{a.title}</Link></li>)}</ul></div></section>
    </>
  );
}
