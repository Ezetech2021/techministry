import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";
import { helpTopics } from "@/content/resources";

export const metadata: Metadata = { title: "Help center", description: "Answers to common questions about TechMinistry websites." };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function HelpCenterPage({ searchParams }: Props) {
  const q = ((await searchParams).q ?? "").trim().toLowerCase().slice(0, 100);
  const results = q
    ? helpTopics.flatMap((t) =>
        t.articles
          .filter((a) => `${a.title} ${a.body.join(" ")}`.toLowerCase().includes(q))
          .map((a) => ({ topic: t, article: a })),
      )
    : [];
  return (
    <>
      <PageHero eyebrow="Help center" title="How can we help?">
        <form className="search" style={{ marginTop: 20 }}>
          <label htmlFor="hq" className="sr-only">Search the help center</label>
          <input id="hq" name="q" defaultValue={q} placeholder="Search for answers" />
          <button className="btn btn-primary">Search</button>
        </form>
      </PageHero>
      <section className="section">
        <div className="container">
          {q && (
            <div style={{ marginBottom: 40 }}>
              <h2>{results.length} result{results.length === 1 ? "" : "s"} for “{q}”</h2>
              <ul>
                {results.map(({ topic, article }) => (
                  <li key={article.slug}><Link href={`/help-center/${topic.slug}/${article.slug}`}>{article.title}</Link> <span className="form-note">in {topic.name}</span></li>
                ))}
              </ul>
              {results.length === 0 && <p>No matches. Try another word, or <Link href="/support">contact support</Link>.</p>}
            </div>
          )}
          <div className="grid grid-2">
            {helpTopics.map((t) => (
              <div key={t.slug} className="card">
                <h3><Link href={`/help-center/${t.slug}`}>{t.name}</Link></h3>
                <ul>{t.articles.map((a) => <li key={a.slug}><Link href={`/help-center/${t.slug}/${a.slug}`}>{a.title}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
