import type { designs } from "@/content/marketing";

type Design = (typeof designs)[number];

// Draws a page preview from a design's palette and layout, so the gallery needs no screenshots.
export function DesignThumb({ d, tall = false }: { d: Design; tall?: boolean }) {
  const [primary, accent, bg] = d.colors;
  const h = tall ? 560 : 240;
  return (
    <svg viewBox={`0 0 400 ${h}`} role="img" aria-label={`${d.name} design preview`} style={{ width: "100%", height: "auto", background: bg }}>
      <rect x="0" y="0" width="400" height="26" fill={bg} />
      <rect x="16" y="9" width="60" height="8" rx="3" fill={primary} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={210 + i * 42} y="10" width="30" height="6" rx="3" fill={primary} opacity="0.5" />)}
      {d.layout === "split" && (
        <>
          <rect x="0" y="26" width="400" height="120" fill={primary} />
          <rect x="24" y="52" width="150" height="14" rx="4" fill="#fff" />
          <rect x="24" y="74" width="120" height="8" rx="4" fill="#fff" opacity="0.7" />
          <rect x="24" y="104" width="70" height="20" rx="10" fill={accent} />
          <rect x="220" y="44" width="156" height="86" rx="10" fill={accent} opacity="0.35" />
        </>
      )}
      {d.layout === "center" && (
        <>
          <rect x="0" y="26" width="400" height="120" fill={primary} />
          <rect x="110" y="56" width="180" height="14" rx="4" fill="#fff" />
          <rect x="140" y="78" width="120" height="8" rx="4" fill="#fff" opacity="0.7" />
          <rect x="165" y="102" width="70" height="20" rx="10" fill={accent} />
        </>
      )}
      {d.layout === "banner" && (
        <>
          <rect x="0" y="26" width="400" height="34" fill={accent} />
          <rect x="24" y="38" width="130" height="10" rx="4" fill={primary} />
          <rect x="24" y="74" width="200" height="16" rx="4" fill={primary} />
          <rect x="24" y="98" width="160" height="8" rx="4" fill={primary} opacity="0.5" />
          <rect x="250" y="70" width="126" height="64" rx="10" fill={primary} opacity="0.85" />
        </>
      )}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={24 + i * 122} y="162" width="108" height="56" rx="8" fill="#fff" stroke={primary} strokeOpacity="0.15" />
          <rect x={34 + i * 122} y="174" width="50" height="7" rx="3" fill={primary} />
          <rect x={34 + i * 122} y="188" width="80" height="5" rx="2" fill={primary} opacity="0.35" />
          <rect x={34 + i * 122} y="198" width="64" height="5" rx="2" fill={primary} opacity="0.35" />
        </g>
      ))}
      {tall && (
        <>
          <rect x="0" y="240" width="400" height="140" fill={primary} opacity="0.08" />
          <rect x="24" y="262" width="160" height="12" rx="4" fill={primary} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="24" y={286 + i * 16} width={330 - i * 40} height="6" rx="3" fill={primary} opacity="0.35" />)}
          <rect x="0" y="400" width="400" height="90" fill={accent} opacity="0.25" />
          <rect x="120" y="428" width="160" height="12" rx="4" fill={primary} />
          <rect x="160" y="452" width="80" height="18" rx="9" fill={accent} />
          <rect x="0" y="500" width="400" height="60" fill={primary} />
        </>
      )}
    </svg>
  );
}
