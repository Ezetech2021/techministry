import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function ChurchAdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="admin">{children}</div>;
}
