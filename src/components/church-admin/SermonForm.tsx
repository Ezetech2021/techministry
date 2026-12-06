"use client";

import { saveSermonAction } from "@/app/sites/[host]/admin/actions";
import { AdminForm, F } from "./AdminForm";

type S = { id: string; title: string; preachedOn: string; speaker: string; series: string; scripture: string; videoUrl: string; audioUrl: string; notes: string };

export function SermonForm({ sermon: s }: { sermon: S }) {
  return (
    <AdminForm action={saveSermonAction} submitLabel="Save sermon">
      <input type="hidden" name="id" value={s.id} />
      <F name="title" label="Title" defaultValue={s.title} required maxLength={160} />
      <div className="form-row">
        <F name="preachedOn" label="Date" type="date" defaultValue={s.preachedOn} required />
        <F name="speaker" label="Speaker" defaultValue={s.speaker} maxLength={100} />
      </div>
      <div className="form-row">
        <F name="series" label="Series" defaultValue={s.series} maxLength={100} />
        <F name="scripture" label="Scripture" defaultValue={s.scripture} maxLength={100} />
      </div>
      <F name="videoUrl" label="Video link" hint="A YouTube or Vimeo link plays right on the page." defaultValue={s.videoUrl} inputMode="url" />
      <F name="audioUrl" label="Audio file link" hint="A direct https:// link to an MP3." defaultValue={s.audioUrl} inputMode="url" />
      <F name="notes" label="Notes or summary" textarea rows={8} defaultValue={s.notes} maxLength={20000} />
    </AdminForm>
  );
}
