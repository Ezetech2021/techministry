import { NextResponse, type NextRequest } from "next/server";
import { classifyHost, parseHostList } from "@/lib/tenant";

const marketingHosts = parseHostList(process.env.MARKETING_HOSTS ?? "localhost:3000");
const tenantBase = process.env.TENANT_BASE_DOMAIN ?? "techministry.app";

export function middleware(req: NextRequest) {
  const route = classifyHost(req.headers.get("host"), marketingHosts, tenantBase);
  const url = req.nextUrl.clone();

  if (route.kind === "marketing") {
    // Old-style title-case addresses (/Pricing, /Church-Websites) redirect to the clean lowercase route.
    // Done here because next.config redirects match paths case-insensitively.
    if (/[A-Z]/.test(url.pathname)) {
      url.pathname = url.pathname.toLowerCase();
      return NextResponse.redirect(url, 308);
    }
    // The internal church-site routes are never reachable directly on the sales site.
    if (url.pathname.startsWith("/sites/")) return NextResponse.rewrite(new URL("/not-found", req.url));
    return NextResponse.next();
  }

  // Church sites: /about on gracechurch.techministry.app is served by /sites/<host>/about.
  url.pathname = `/sites/${encodeURIComponent(route.host)}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|icon.svg|robots.txt|sitemap.xml|api/).*)"],
};
