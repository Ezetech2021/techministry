"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function ChurchMobileNav({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);
  return (
    <div className="ch-mobile">
      <button className="ch-menu-btn" aria-expanded={open} aria-controls="ch-menu" onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav id="ch-menu" className="ch-menu" aria-label="Mobile">
          {items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>)}
        </nav>
      )}
    </div>
  );
}
