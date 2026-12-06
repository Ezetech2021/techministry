import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Billing policy" };

export default function Page() {
  return <LegalPage title="Billing policy" sections={[["Monthly billing", "Placeholder: plans are billed monthly in advance."], ["Minimum terms", "Placeholder: website plans have a 6-month minimum and growth plans a 12-month minimum."], ["Failed payments", "Placeholder: what happens if a payment fails."]]} />;
}
