import Link from "next/link";
import type { ReactNode } from "react";
import { formatPrice, plans, type Plan } from "@/config/site";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, center }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "center" : undefined} style={{ marginBottom: 36 }}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

// FAQ list using native <details>, plus FAQPage structured data for search engines.
export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article id={plan.id} className={`card plan${plan.badge === "Most popular" ? " featured" : ""}`}>
      {plan.badge && <span className="badge">{plan.badge}</span>}
      <h3>{plan.name}</h3>
      <div style={{ color: "var(--ink-soft)" }}>{plan.summary}</div>
      <div className="price">
        {formatPrice(plan.monthly)}<small>/month</small>
      </div>
      <div style={{ fontSize: "0.92rem" }}><strong>Best for:</strong> {plan.bestFor}</div>
      {plan.savings && <div className="savings">Save {formatPrice(plan.savings)}/mo compared with regular prices</div>}
      <ul className="checklist">
        {plan.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <Link href={`/consultation?plan=${plan.id}`} className={`btn ${plan.badge ? "btn-primary" : "btn-secondary"}`}>
        {plan.group === "growth" ? "Talk to us" : "Get started"}
      </Link>
      <div className="term">{plan.minimumMonths}-month minimum · $0 upfront design</div>
    </article>
  );
}

export function PlanGrid({ group }: { group: Plan["group"] }) {
  return (
    <div className="plans">
      {plans.filter((p) => p.group === group).map((p) => <PlanCard key={p.id} plan={p} />)}
    </div>
  );
}

const Y = () => <span className="yes" aria-label="Included">✓</span>;
const N = () => <span aria-label="Not included">–</span>;

export function CompareTable() {
  const rows: { group?: string; label?: string; note?: string; total?: boolean; cells?: ReactNode[] }[] = [
    { group: "Website and platform" },
    { label: "Custom design, $0 upfront", cells: plans.map(() => <Y key="y" />) },
    { label: "All platform modules", cells: plans.map(() => <Y key="y" />) },
    { label: "Hosting, SSL, backups", cells: plans.map(() => <Y key="y" />) },
    { label: "Minimum term", cells: plans.map((p) => `${p.minimumMonths} months`) },
    { group: "Support and management" },
    { label: "Account manager", cells: plans.map((p) => (p.id === "launch" ? <N key="n" /> : <Y key="y" />)) },
    { label: "Monthly content updates", cells: ["–", "4 hrs", "6 hrs", "8 hrs", "12 hrs"] },
    { label: "Support level", cells: ["Standard", "Priority", "Priority", "Premier", "Premier"] },
    { label: "Planning time", cells: ["–", "30 min/mo", "1 hr/mo", "Weekly, then monthly", "Weekly"] },
    { group: "Marketing services (regular price if bought on their own)" },
    { label: "Scheduled strategy consulting", note: "Regularly $250/hr", cells: plans.map((p) => (p.group === "growth" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Monthly performance reporting", note: "Included with marketing services", cells: plans.map((p) => (p.group === "growth" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Search and AI-answer optimization", note: "Regularly $299/mo", cells: plans.map((p) => (p.group === "growth" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Ad management on Meta, Google, Bing, LinkedIn, and YouTube", note: "Regularly $699/mo, plus ad spend", cells: plans.map((p) => (p.group === "growth" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Google Ad Grants management ($10K/mo in free ads)", note: "Regularly $499/mo", cells: plans.map((p) => (p.group === "growth" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Email marketing and automation", note: "Regularly $299/mo", cells: plans.map((p) => (p.id === "grow" || p.id === "ascend" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Social media management", note: "Regularly $499/mo", cells: plans.map((p) => (p.id === "grow" || p.id === "ascend" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Content writing", note: "Regularly $150/hr, up to 4 hrs/mo", cells: plans.map((p) => (p.id === "grow" || p.id === "ascend" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Annual marketing plan", note: "Regularly $2,500 one-time", cells: plans.map((p) => (p.id === "grow" || p.id === "ascend" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Fractional marketing director", note: "Regularly $5,000/mo", cells: plans.map((p) => (p.id === "ascend" ? <Y key="y" /> : <N key="n" />)) },
    { label: "Your monthly savings", total: true, cells: plans.map((p) => (p.savings ? <strong key="s">{formatPrice(p.savings)}/mo</strong> : <N key="n" />)) },
  ];
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Plan comparison">
      <table className="compare">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={p.badge === "Most popular" ? "col-featured" : undefined}>{p.name}<br /><small>{formatPrice(p.monthly)}/mo</small></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) =>
            r.group ? (
              <tr key={i} className="group"><td colSpan={plans.length + 1}>{r.group}</td></tr>
            ) : (
              <tr key={i}>
                <th scope="row" style={{ fontWeight: r.total ? 700 : 500 }}>
                  {r.label}
                  {r.note && <><br /><small className="form-note">{r.note}</small></>}
                </th>
                {r.cells!.map((c, j) => <td key={j} className={plans[j].badge === "Most popular" ? "col-featured" : undefined}>{c}</td>)}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}

export function CompareFootnote() {
  return <p className="form-note center" style={{ marginTop: 14 }}>Regular prices are what each service costs when bought on its own. One-time items are spread over 12 months in the savings.</p>;
}

export function CtaBand({ title, lead, primary = { href: "/consultation", label: "Book a consultation" } }: { title: string; lead?: string; primary?: { href: string; label: string } }) {
  return (
    <section className="section dark">
      <div className="container center">
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
        <div className="btn-row">
          <Link href={primary.href} className="btn btn-primary">{primary.label}</Link>
          <Link href="/pricing" className="btn btn-secondary">See plans</Link>
        </div>
      </div>
    </section>
  );
}
