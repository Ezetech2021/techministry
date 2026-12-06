import Link from "next/link";

// TechMinistry mark: a simple cross inside a rounded square, followed by the wordmark.
export function CrossMark({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#1e4d45" />
      <rect x="14" y="6" width="4" height="20" rx="1.5" fill="#fff" />
      <rect x="8.5" y="11" width="15" height="4" rx="1.5" fill="#d9653b" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="logo" aria-label="TechMinistry home">
      <CrossMark />
      <span>
        <span className="tm-tech">Tech</span>
        <span className="tm-ministry">Ministry</span>
      </span>
    </Link>
  );
}
