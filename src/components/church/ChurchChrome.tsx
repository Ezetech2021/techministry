import Link from "next/link";
import type { Tenant } from "@/lib/church";
import { pageHref } from "@/lib/church";
import { CrossMark } from "@/components/Logo";
import { ChurchMobileNav } from "./ChurchMobileNav";

export function ChurchHeader({ tenant, nav }: { tenant: Tenant; nav: { slug: string; title: string }[] }) {
  const items = [
    ...nav.map((p) => ({ href: pageHref(p.slug), label: p.title })),
    { href: "/sermons", label: "Sermons" },
    { href: "/events", label: "Events" },
  ];
  return (
    <header className="ch-header">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="ch-wrap ch-header-row">
        <Link href="/" className="ch-brand">{tenant.name}</Link>
        <nav className="ch-nav" aria-label="Main">
          {items.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}
          <Link href="/give" className="ch-btn">Give</Link>
        </nav>
        <ChurchMobileNav items={[...items, { href: "/give", label: "Give" }]} />
      </div>
    </header>
  );
}

export function ChurchFooter({ tenant }: { tenant: Tenant }) {
  const s = tenant.settings;
  return (
    <footer className="ch-footer">
      <div className="ch-wrap ch-footer-grid">
        <div>
          <strong>{tenant.name}</strong>
          {s.tagline && <p>{s.tagline}</p>}
        </div>
        <div>
          {s.address && <p>{s.address}</p>}
          {s.serviceTimes && <p style={{ whiteSpace: "pre-line" }}>{s.serviceTimes}</p>}
        </div>
        <div>
          {s.phone && <p><a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a></p>}
          {s.email && <p><a href={`mailto:${s.email}`}>{s.email}</a></p>}
          {s.facebook && <p><a href={s.facebook} rel="noopener">Facebook</a></p>}
          {s.youtube && <p><a href={s.youtube} rel="noopener">YouTube</a></p>}
        </div>
      </div>
      <div className="ch-wrap ch-built">
        <CrossMark size={16} /> <span>Website by TechMinistry</span>
      </div>
    </footer>
  );
}
