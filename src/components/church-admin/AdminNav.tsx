"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/sermons", label: "Sermons" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/giving", label: "Giving" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav() {
  // Requests arrive rewritten as /sites/<host>/admin/..., so match on the tail.
  const path = usePathname().replace(/^\/sites\/[^/]+/, "");
  return (
    <nav className="cadmin-nav" aria-label="Admin">
      {links.map((l) => {
        const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
        return <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined}>{l.label}</Link>;
      })}
    </nav>
  );
}
