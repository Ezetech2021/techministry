import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of service" };

export default function Page() {
  return <LegalPage title="Terms of service" sections={[["Using the service", "Placeholder: the rules for using TechMinistry websites and services."], ["Your content", "Placeholder: you own your content; you grant us permission to host it."], ["Ending service", "Placeholder: how either side can end the agreement after the minimum term."]]} />;
}
