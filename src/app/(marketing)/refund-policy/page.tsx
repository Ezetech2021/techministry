import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Refund policy" };

export default function Page() {
  return <LegalPage title="Refund policy" sections={[["Monthly fees", "Placeholder: when monthly fees can be refunded."], ["Cancelling early", "Placeholder: what is owed when cancelling during a minimum term."], ["Ad spend", "Placeholder: ad spend is paid to ad networks and is not refundable by TechMinistry."]]} />;
}
