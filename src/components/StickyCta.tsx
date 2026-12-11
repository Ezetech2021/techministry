"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Small "Ready to start?" bar that floats in at the bottom right once the visitor scrolls.
export function StickyCta() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    setClosed(sessionStorage.getItem("tm-cta-closed") === "1");
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (closed || /^\/(consultation|thank-you|sign-in)/.test(path)) return null;
  return (
    <div className={`sticky-cta${show ? " on" : ""}`} aria-hidden={!show}>
      <span>Ready to start?</span>
      <Link href="/consultation" className="btn btn-primary" tabIndex={show ? 0 : -1}>Book a consultation</Link>
      <button type="button" aria-label="Hide this bar" tabIndex={show ? 0 : -1} onClick={() => { sessionStorage.setItem("tm-cta-closed", "1"); setClosed(true); }}>×</button>
    </div>
  );
}
