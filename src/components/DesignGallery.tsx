"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { designs, type DesignCategory } from "@/content/marketing";
import { DesignThumb } from "./DesignThumb";

const filters: { id: "all" | DesignCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "church", label: "Churches" },
  { id: "ministry", label: "Ministries" },
  { id: "nonprofit", label: "Nonprofits" },
  { id: "school", label: "Schools" },
];

const PAGE = 9;

// Filterable design gallery. The filter lives in the URL (?type=church) so filtered views can be shared.
export function DesignGallery({ limit }: { limit?: number }) {
  const params = useSearchParams();
  const router = useRouter();
  const current = (params.get("type") ?? "all") as (typeof filters)[number]["id"];
  const [shown, setShown] = useState(limit ?? PAGE);
  const [preview, setPreview] = useState<(typeof designs)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = designs.filter((d) => current === "all" || d.category === current);
  const visible = list.slice(0, shown);

  const choose = (id: string) => {
    const q = new URLSearchParams(params.toString());
    if (id === "all") q.delete("type");
    else q.set("type", id);
    router.replace(`?${q.toString()}`, { scroll: false });
    setShown(limit ?? PAGE);
  };

  const open = (d: (typeof designs)[number]) => {
    setPreview(d);
    dialogRef.current?.showModal();
  };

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
      <div className="gallery">
        {visible.map((d) => (
          <article key={d.name} className="card design-card">
            <button onClick={() => open(d)} aria-label={`Preview the ${d.name} design`}>
              <DesignThumb d={d} />
            </button>
            <div className="meta">
              <strong>{d.name}</strong>
              <span>{d.category}</span>
            </div>
          </article>
        ))}
      </div>
      {!limit && shown < list.length && (
        <div className="center" style={{ marginTop: 28 }}>
          <button className="btn btn-secondary" onClick={() => setShown((n) => n + PAGE)}>Load more designs</button>
        </div>
      )}
      <dialog ref={dialogRef} className="dialog" onClose={() => setPreview(null)} onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}>
        {preview && (
          <>
            <div className="dialog-head">
              <strong>{preview.name} · full page preview</strong>
              <button className="btn btn-secondary" onClick={() => dialogRef.current?.close()}>Close</button>
            </div>
            <div style={{ maxHeight: "75vh", overflow: "auto" }}>
              <DesignThumb d={preview} tall />
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
