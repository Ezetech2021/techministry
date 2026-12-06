import Link from "next/link";
import { plans, formatPrice, site } from "@/config/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p style={{ marginTop: 14 }}>{site.tagline}.</p>
            {site.salesPhone && <p><a href={`tel:${site.salesPhone.replace(/\D/g, "")}`}>{site.salesPhone}</a></p>}
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div>
            <h4>Websites</h4>
            <ul>
              <li><Link href="/church-websites">Church websites</Link></li>
              <li><Link href="/ministry-websites">Ministry websites</Link></li>
              <li><Link href="/author-websites">Author websites</Link></li>
              <li><Link href="/nonprofit-websites">Nonprofit websites</Link></li>
              <li><Link href="/websites">All designs</Link></li>
            </ul>
          </div>
          <div>
            <h4>Plans</h4>
            <ul>
              {plans.map((p) => (
                <li key={p.id}><Link href={`/pricing#${p.id}`}>{p.name}, {formatPrice(p.monthly)}/mo</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/guides">Guides</Link></li>
              <li><Link href="/videos">Videos</Link></li>
              <li><Link href="/help-center">Help center</Link></li>
              <li><Link href="/domains">Domain checker</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/reviews">Reviews</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/support">Support</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.legalName}{site.city ? ` · ${site.city}` : ""}</span>
          <span>
            <Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/billing-policy">Billing</Link> · <Link href="/refund-policy">Refunds</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
