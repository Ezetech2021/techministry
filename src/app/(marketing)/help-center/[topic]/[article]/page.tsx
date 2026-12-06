import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { helpTopics } from "@/content/resources";

type Props = { params: Promise<{ topic: string; article: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => helpTopics.flatMap((t) => t.articles.map((a) => ({ topic: t.slug, article: a.slug })));

const find = async (params: Props["params"]) => {
  const { topic, article } = await params;
  const t = helpTopics.find((x) => x.slug === topic);
  return { t, a: t?.articles.find((x) => x.slug === article) };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { a } = await find(params);
  return a ? { title: a.title } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { t, a } = await find(params);
  if (!t || !a) notFound();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs"><Link href="/help-center">Help center</Link> / <Link href={`/help-center/${t.slug}`}>{t.name}</Link></div>
          <h1>{a.title}</h1>
        </div>
      </section>
      <article className="section">
        <div className="container prose">
          {a.body.map((p, i) => <p key={i}>{p}</p>)}
          <p className="form-note">Still stuck? <Link href="/support">Contact support</Link>.</p>
        </div>
      </article>
    </>
  );
}
