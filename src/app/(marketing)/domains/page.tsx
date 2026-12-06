import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { DomainChecker } from "@/components/DomainChecker";

export const metadata: Metadata = { title: "Free domain name checker", description: "Check whether a web address is available for your church or ministry." };

export default function DomainsPage() {
  return (
    <>
      <PageHero eyebrow="Free tool" title="Find a web address for your church" lead="Type a name to see if it's available. If it's taken, we'll suggest a few ideas." />
      <section className="section">
        <div className="container">
          <DomainChecker />
          <div className="grid grid-3" style={{ marginTop: 40 }}>
            <div className="card"><h3>Instant check</h3><p>We look up the public domain registry in real time.</p></div>
            <div className="card"><h3>Ideas when it's taken</h3><p>Suggestions that still sound like your church.</p></div>
            <div className="card"><h3>We'll connect it</h3><p>Every plan includes setup on your own domain.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
