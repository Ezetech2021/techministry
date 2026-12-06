"use client";

import { savePageAction } from "@/app/sites/[host]/admin/actions";
import type { Block } from "@/lib/blocks";
import { AdminForm, F } from "./AdminForm";
import { BlockEditor } from "./BlockEditor";

type Page = { id: string; title: string; slug: string; published: boolean; navOrder: number | null; blocks: Block[] };

export function PageEditForm({ page }: { page: Page }) {
  const home = page.slug === "home";
  return (
    <AdminForm action={savePageAction} submitLabel="Save page">
      <input type="hidden" name="id" value={page.id} />
      <div className="form-row">
        <F name="title" label="Page title" defaultValue={page.title} required maxLength={80} />
        {home ? (
          <div className="field"><label>Web address</label><p className="form-note">This is your homepage.</p></div>
        ) : (
          <F name="slug" label="Web address" defaultValue={page.slug} required maxLength={60} />
        )}
      </div>
      {!home && (
        <div className="form-row">
          <label className="check"><input type="checkbox" name="published" defaultChecked={page.published} /> Published (visible to visitors)</label>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <label className="check"><input type="checkbox" name="inMenu" defaultChecked={page.navOrder != null} /> Show in menu, position</label>
            <input aria-label="Menu position" name="navOrder" type="number" min={0} max={99} defaultValue={page.navOrder ?? 10} style={{ width: 80, padding: 8, borderRadius: 8, border: "1px solid #cfc6b8" }} />
          </div>
        </div>
      )}
      <h2 style={{ fontSize: "1.3rem", marginTop: 12 }}>Sections</h2>
      <BlockEditor initial={page.blocks} />
    </AdminForm>
  );
}
