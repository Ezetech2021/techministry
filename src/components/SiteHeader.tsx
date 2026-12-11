import Link from "next/link";
import { mainNav, site } from "@/config/site";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { PhoneIcon, telHref } from "./Phone";

export function SiteHeader() {
  const phone = site.salesPhone || site.supportPhone;
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="topbar">
        <div className="container">
          {phone && (
            <a href={telHref(phone)} className="topbar-call" aria-label={`Call us at ${phone}`}>
              <PhoneIcon />{phone}
            </a>
          )}
          <Link href="/sign-in" className="topbar-signin">Client sign in</Link>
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
