import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/Blocks";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact us", description: "Get in touch with the TechMinistry team." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your ministry" />
      <section className="section">
        <div className="container split">
          <div className="card"><h2 style={{ fontSize: "1.5rem" }}>Send a message</h2><Suspense><LeadForm kind="contact" /></Suspense></div>
          <div>
            <h2 style={{ fontSize: "1.5rem" }}>Contact details</h2>
            <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
            {site.salesPhone && <p>Sales: <a href={`tel:${site.salesPhone.replace(/\D/g, "")}`}>{site.salesPhone}</a></p>}
            {site.supportPhone && <p>Support: <a href={`tel:${site.supportPhone.replace(/\D/g, "")}`}>{site.supportPhone}</a></p>}
            {site.city && <p>{site.city}</p>}
          </div>
        </div>
      </section>
    </>
  );
}
