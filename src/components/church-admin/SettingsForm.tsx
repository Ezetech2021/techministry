"use client";

import { saveSettingsAction } from "@/app/sites/[host]/admin/actions";
import type { ChurchSettings } from "@/lib/church-settings";
import { AdminForm, F, FieldError } from "./AdminForm";

const zones = ["America/New_York", "America/Chicago", "America/Denver", "America/Phoenix", "America/Los_Angeles", "America/Anchorage", "Pacific/Honolulu"];

export function SettingsForm({ name, theme, settings: s, themes }: { name: string; theme: string; settings: ChurchSettings; themes: { id: string; name: string; colors: string[] }[] }) {
  const tz = s.timezone ?? "America/Chicago";
  return (
    <AdminForm action={saveSettingsAction} submitLabel="Save settings">
      <F name="name" label="Church name" defaultValue={name} required maxLength={100} />
      <F name="tagline" label="Tagline" defaultValue={s.tagline ?? ""} maxLength={160} />
      <F name="address" label="Address" defaultValue={s.address ?? ""} maxLength={200} />
      <F name="serviceTimes" label="Service times" hint="One per line, e.g. Sunday 10:30 AM" textarea rows={3} defaultValue={s.serviceTimes ?? ""} maxLength={300} />
      <div className="form-row">
        <F name="phone" label="Phone" type="tel" defaultValue={s.phone ?? ""} maxLength={40} />
        <F name="email" label="Email" type="email" defaultValue={s.email ?? ""} />
      </div>
      <div className="form-row">
        <F name="facebook" label="Facebook link" defaultValue={s.facebook ?? ""} maxLength={200} />
        <F name="youtube" label="YouTube link" defaultValue={s.youtube ?? ""} maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="f-timezone">Time zone</label>
        <select id="f-timezone" name="timezone" defaultValue={tz}>
          {(zones.includes(tz) ? zones : [tz, ...zones]).map((z) => <option key={z} value={z}>{z.replace(/_/g, " ")}</option>)}
        </select>
        <FieldError name="timezone" />
      </div>
      <fieldset className="theme-pick">
        <legend style={{ fontWeight: 600, marginBottom: 8 }}>Theme</legend>
        {themes.map((t) => (
          <label key={t.id}>
            <span><input type="radio" name="theme" value={t.id} defaultChecked={t.id === theme} /> {t.name}</span>
            <span className="swatches">{t.colors.map((c) => <span key={c} style={{ background: c }} />)}</span>
          </label>
        ))}
      </fieldset>
      <FieldError name="theme" />
    </AdminForm>
  );
}
