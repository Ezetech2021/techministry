import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = { title: "Client sign in", robots: { index: false } };

// The client portal (support requests, project tracker, billing) arrives in Phase 3.
export default function ClientSignInPage() {
  return (
    <>
      <PageHero title="Client sign in" lead="The client portal is coming soon." />
      <section className="section">
        <div className="container prose">
          <p>Soon you'll sign in here to send support requests, follow your website project, and see billing. Until then, please <Link href="/contact">contact us</Link> and we'll help right away.</p>
          <p className="form-note">TechMinistry staff: <Link href="/admin">sign in to the admin</Link>.</p>
        </div>
      </section>
    </>
  );
}
