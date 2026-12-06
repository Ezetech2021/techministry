// Decides which part of the app a request belongs to, from its Host header.
// Pure function so it can run in middleware and be unit tested.

export type HostRoute =
  | { kind: "marketing" }
  | { kind: "tenant-subdomain"; slug: string; host: string }
  | { kind: "tenant-custom"; host: string };

export function classifyHost(rawHost: string | null, marketingHosts: string[], tenantBase: string): HostRoute {
  const host = (rawHost ?? "").trim().toLowerCase();
  if (!host || marketingHosts.includes(host)) return { kind: "marketing" };
  const bare = host.replace(/:\d+$/, "");
  if (marketingHosts.some((h) => h.replace(/:\d+$/, "") === bare)) return { kind: "marketing" };
  // Hosting previews (Cloudflare workers.dev, Vercel) and local IPs get the marketing site.
  if (bare.endsWith(".workers.dev") || bare.endsWith(".vercel.app") || /^\d+\.\d+\.\d+\.\d+$/.test(bare) || bare === "localhost") return { kind: "marketing" };
  const base = tenantBase.toLowerCase();
  if (bare === base || bare === `www.${base}`) return { kind: "marketing" };
  if (bare.endsWith(`.${base}`)) {
    const slug = bare.slice(0, -(base.length + 1));
    if (/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(slug)) return { kind: "tenant-subdomain", slug, host: bare };
    return { kind: "marketing" };
  }
  return { kind: "tenant-custom", host: bare };
}

export const parseHostList = (v: string | undefined) =>
  (v ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
