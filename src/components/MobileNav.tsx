"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type Item = { label: string; href: string };

// Slide-out menu: closes on overlay click, close button, link click, Escape, or when the window grows past the breakpoint.
export function MobileNav({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const drawer = drawerRef.current;
    drawer?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && drawer) {
        // Keep keyboard focus inside the open drawer.
        const f = drawer.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const onResize = () => window.innerWidth > 1024 && close();
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("menu-open");
    };
  }, [open, close]);

  return (
    <>
      <button ref={toggleRef} className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
        Menu
      </button>
      <div className="drawer-overlay" onClick={close} aria-hidden="true" />
      <div id="mobile-nav" ref={drawerRef} className="drawer" role="dialog" aria-modal="true" aria-label="Site menu" inert={!open}>
        <button className="drawer-close" onClick={close} aria-label="Close menu">×</button>
        <Link href="/" onClick={close}>Home</Link>
        {items.map((i) => (
          <Link key={i.href} href={i.href} onClick={close}>{i.label}</Link>
        ))}
        <Link href="/sign-in" onClick={close}>Client sign in</Link>
        <Link href="/consultation" className="btn btn-primary" onClick={close}>Book a consultation</Link>
      </div>
    </>
  );
}
