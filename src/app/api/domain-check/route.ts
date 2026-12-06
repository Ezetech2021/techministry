import { NextResponse } from "next/server";

const DOMAIN = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;

// Checks registration through the public RDAP registry service.
// 404 from RDAP means no registration record was found, so the name is likely available.
export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("domain") ?? "";
  const domain = raw.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  if (!DOMAIN.test(domain)) return NextResponse.json({ error: "Enter a domain like gracechurch.org" }, { status: 400 });
  try {
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      headers: { accept: "application/rdap+json" },
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    });
    if (res.status === 404) return NextResponse.json({ domain, available: true });
    if (res.ok) return NextResponse.json({ domain, available: false });
    return NextResponse.json({ domain, available: null, error: "The registry did not answer. Try again shortly." }, { status: 502 });
  } catch {
    return NextResponse.json({ domain, available: null, error: "The registry did not answer. Try again shortly." }, { status: 502 });
  }
}
