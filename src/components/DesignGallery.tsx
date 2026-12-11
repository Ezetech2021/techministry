"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { designs, type DesignCategory } from "@/content/marketing";
import { DesignThumb } from "./DesignThumb";

const filters: { id: "all" | DesignCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "church", label: "Churches" },
  { id: "ministry", label: "Ministries" },
  { id: "nonprofit", label: "Nonprofits" },
  { id: "school", label: "Schools" },
];

const PAGE = 8;

// Filterable design gallery. The filter lives in the URL (?type=church) so filtered views can be shared.
export function DesignGallery({ limit }: { limit?: number }) {
  const params = useSearchParams();
  const router = useRouter();
  const current = (params.get("type") ?? "all") as (typeof filters)[number]["id"];
  const [shown, setShown] = useState(limit ?? PAGE);
  const [at, setAt] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = designs.filter((d) => current === "all" || d.category === current);
  const preview = at === null || list.length === 0 ? null : list[((at % list.length) + list.length) % list.length];
  const visible = list.slice(0, shown);

  const choose = (id: string) => {
    const q = new URLSearchParams(params.toString());
    if (id === "all") q.delete("type");
    else q.set("type", id);
    router.replace(`?${q.toString()}`, { scroll: false });
    setShown(limit ?? PAGE);
  };

  const open = (i: number) => {
    setAt(i);
    dialogRef.current?.showModal();
  };
  const step = (dir: 1 | -1) => setAt((i) => (i === null ? i : (i + dir + list.length) % list.length));

  // Each design opens at the top of its page.
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [at]);

  return (
    <div>
      {!limit && (
        <div className="filters" role="group" aria-label="Filter designs">
          {filters.map((f) => (
            <button key={f.id} className="chip" aria-pressed={current === f.id} onClick={() => choose(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      )}
      <div className="gallery" key={current}>
        {visible.map((d, i) => (
          <article key={d.name} className="card design-card" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <button className="design-shot" onClick={() => open(i)} aria-label={`Preview the ${d.name} design`}>
              <DesignThumb d={d} />
              <span className="design-hover" aria-hidden><span className="btn btn-primary">View full page</span></span>
            </button>
            <div className="meta">
              <div><strong>{d.name}</strong><span>{d.category} · {d.layout} layout</span></div>
              <button className="link-btn" onClick={() => open(i)} tabIndex={-1} aria-hidden>View full page →</button>
            </div>
          </article>
        ))}
      </div>
      {!limit && shown < list.length && (
        <div className="center" style={{ marginTop: 28 }}>
          <button className="btn btn-secondary" onClick={() => setShown((n) => n + PAGE)}>Load more designs</button>
        </div>
      )}
      <dialog
        ref={dialogRef}
        className="dialog preview-dialog"
        aria-label={preview ? `${preview.name} full page preview` : "Design preview"}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      >
        {preview && at !== null && (
          <>
            <div className="dialog-head">
              <strong>{preview.name} <span className="muted">· {(at % list.length) + 1} of {list.length}</span></strong>
              <button className="btn btn-secondary" onClick={() => dialogRef.current?.close()}>Close</button>
            </div>
            <div ref={scroller} className="preview-scroll" key={preview.name}>
              <DesignThumb d={preview} tall />
            </div>
            {list.length > 1 && (
              <>
                <button type="button" className="shelf-arrow prev preview-arrow" aria-label="Previous design" onClick={() => step(-1)}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
                </button>
                <button type="button" className="shelf-arrow next preview-arrow" aria-label="Next design" onClick={() => step(1)}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
                </button>
              </>
            )}
          </>
        )}
      </dialog>
    </div>
  );
}
