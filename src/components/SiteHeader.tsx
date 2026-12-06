import Link from "next/link";
import { mainNav, site } from "@/config/site";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="topbar">
        <div className="container">
          {site.salesPhone && <a href={`tel:${site.salesPhone.replace(/\D/g, "")}`}>Sales: {site.salesPhone}</a>}
          {site.supportPhone && <a href={`tel:${site.supportPhone.replace(/\D/g, "")}`}>Support: {site.supportPhone}</a>}
          <Link href="/support">Support</Link>
          <Link href="/sign-in">Client sign in</Link>
        </div>
      </div>
      <header className="site-header">
        <div className="container">
          <Logo />
          <nav className="main-nav" aria-label="Main">
            {mainNav.map((i) => (
              <Link key={i.href} href={i.href}>{i.label}</Link>
            ))}
          </nav>
          <Link href="/consultation" className="btn btn-primary header-cta">Book a consultation</Link>
          <MobileNav items={mainNav} />
        </div>
      </header>
    </>
  );
}
