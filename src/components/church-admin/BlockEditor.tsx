"use client";

import { useState } from "react";
import { blockMeta, type Block, type BlockType } from "@/lib/blocks";

type Item = { title: string; text: string };
type AnyBlock = Block & Record<string, unknown>;

// Section editor: add, edit, reorder and remove the page's blocks. The result is posted as JSON
// and validated again on the server.
export function BlockEditor({ initial }: { initial: Block[] }) {
  const [blocks, setBlocks] = useState<AnyBlock[]>(initial as AnyBlock[]);
  const [adding, setAdding] = useState<BlockType>("text");

  const update = (i: number, patch: Record<string, unknown>) => setBlocks((b) => b.map((x, j) => (j === i ? ({ ...x, ...patch } as AnyBlock) : x)));
  const move = (i: number, d: -1 | 1) =>
    setBlocks((b) => {
      const n = [...b];
      const j = i + d;
      if (j < 0 || j >= n.length) return b;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
  const remove = (i: number) => setBlocks((b) => b.filter((_, j) => j !== i));

  return (
    <div className="blocks-editor">
      <input type="hidden" name="blocks" value={JSON.stringify(blocks)} />
      {blocks.length === 0 && <p className="form-note">This page has no sections yet. Add one below.</p>}
      <ol className="block-list">
        {blocks.map((b, i) => {
          const meta = blockMeta[b.type];
          return (
            <li key={i} className="block-item">
              <div className="block-head">
                <strong>{i + 1}. {meta.label}</strong>
                <div className="block-tools">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${meta.label} up`}>↑</button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label={`Move ${meta.label} down`}>↓</button>
                  <button type="button" onClick={() => remove(i)} aria-label={`Remove ${meta.label}`}>Remove</button>
                </div>
              </div>
              {meta.fields.length === 0 && <p className="form-note">No settings. This section fills itself in.</p>}
              {meta.fields.map((f) => {
                const id = `b${i}-${f.key}`;
                const v = b[f.key];
                if (f.kind === "items") {
                  const items = (Array.isArray(v) ? v : []) as Item[];
                  const setItems = (n: Item[]) => update(i, { [f.key]: n });
                  return (
                    <fieldset key={f.key} className="field items-field">
                      <legend>{f.label}</legend>
                      {items.map((it, k) => (
                        <div key={k} className="item-row">
                          <input aria-label={`Card ${k + 1} title`} value={it.title} maxLength={80} onChange={(e) => setItems(items.map((x, m) => (m === k ? { ...x, title: e.target.value } : x)))} />
                          <input aria-label={`Card ${k + 1} text`} value={it.text} maxLength={300} onChange={(e) => setItems(items.map((x, m) => (m === k ? { ...x, text: e.target.value } : x)))} />
                          <button type="button" onClick={() => setItems(items.filter((_, m) => m !== k))} aria-label={`Remove card ${k + 1}`}>✕</button>
                        </div>
                      ))}
                      {items.length < 6 && <button type="button" className="link-btn" onClick={() => setItems([...items, { title: "", text: "" }])}>+ Add card</button>}
                    </fieldset>
                  );
                }
                return (
                  <div key={f.key} className="field">
                    <label htmlFor={id}>{f.label}</label>
                    {f.kind === "textarea" ? (
                      <textarea id={id} rows={4} value={String(v ?? "")} onChange={(e) => update(i, { [f.key]: e.target.value })} />
                    ) : f.kind === "number" ? (
                      <input id={id} type="number" min={1} max={6} value={Number(v ?? 3)} onChange={(e) => update(i, { [f.key]: Math.min(6, Math.max(1, Number(e.target.value) || 1)) })} />
                    ) : (
                      <input id={id} value={String(v ?? "")} onChange={(e) => update(i, { [f.key]: e.target.value })} />
                    )}
                  </div>
                );
              })}
            </li>
          );
        })}
      </ol>
      <div className="add-block">
        <label htmlFor="add-block">Add a section</label>
        <select id="add-block" value={adding} onChange={(e) => setAdding(e.target.value as BlockType)}>
          {(Object.keys(blockMeta) as BlockType[]).map((t) => <option key={t} value={t}>{blockMeta[t].label}</option>)}
        </select>
        <button type="button" className="btn btn-secondary" disabled={blocks.length >= 40} onClick={() => setBlocks((b) => [...b, structuredClone(blockMeta[adding].starter) as AnyBlock])}>Add</button>
      </div>
    </div>
  );
}
