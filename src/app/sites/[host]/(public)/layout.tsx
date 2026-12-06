import { notFound } from "next/navigation";
import { getNavPages, getTenantByHost } from "@/lib/church";
import { themeStyle } from "@/lib/themes";
import { ChurchFooter, ChurchHeader } from "@/components/church/ChurchChrome";
import "../church.css";

export const dynamic = "force-dynamic";

export default async function ChurchPublicLayout({ children, params }: { children: React.ReactNode; params: Promise<{ host: string }> }) {
  const tenant = await getTenantByHost((await params).host);
  if (!tenant || tenant.status === "paused") notFound();
  const nav = await getNavPages(tenant.id);
  return (
    <div className="church" style={themeStyle(tenant.theme) as React.CSSProperties}>
      <ChurchHeader tenant={tenant} nav={nav} />
      <main id="main">{children}</main>
      <ChurchFooter tenant={tenant} />
    </div>
  );
}
