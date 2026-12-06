import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

const copy: Record<string, string> = {
  consultation: "We'll reach out within one business day to set up your consultation.",
  contact: "We've received your message and will reply soon.",
  "neighbor-reach": "We'll review your church's details and follow up with a plan.",
  careers: "Thanks for applying. We'll be in touch if your experience is a fit.",
};

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const form = (await searchParams).form ?? "";
  return (
    <>
      <PageHero title="Thank you!" lead={copy[form] ?? "We've received your details."} />
      <section className="section">
        <div className="container btn-row">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <Link href="/resources" className="btn btn-secondary">Browse resources</Link>
        </div>
      </section>
    </>
  );
}
