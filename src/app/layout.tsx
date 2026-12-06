import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: church and ministry websites, $0 upfront`, template: `%s | ${site.name}` },
  description: "TechMinistry designs, hosts, and supports websites for churches, ministries, and nonprofits, with giving, events, and sermons built in and no upfront design cost.",
  openGraph: { type: "website", siteName: site.name },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#1e4d45", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
