import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return <LegalPage title="Privacy policy" sections={[["What we collect", "Placeholder: contact details you submit in forms, and basic site analytics."], ["How we use it", "Placeholder: to reply to you and provide our services. We do not sell personal data."], ["Your choices", "Placeholder: how to ask us to update or delete your information."]]} />;
}
