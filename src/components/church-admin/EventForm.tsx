"use client";

import { saveEventAction } from "@/app/sites/[host]/admin/actions";
import { AdminForm, F } from "./AdminForm";

type E = { id: string; title: string; startsAt: string; endsAt: string; location: string; description: string; capacity: string; price: string; registrationOpen: boolean };

export function EventForm({ event: e, tz }: { event: E; tz: string }) {
  return (
    <AdminForm action={saveEventAction} submitLabel="Save event">
      <input type="hidden" name="id" value={e.id} />
      <F name="title" label="Event name" defaultValue={e.title} required maxLength={160} />
      <div className="form-row">
        <F name="startsAt" label="Starts" type="datetime-local" defaultValue={e.startsAt} required hint={`Times are in ${tz.replace(/_/g, " ")}.`} />
        <F name="endsAt" label="Ends (optional)" type="datetime-local" defaultValue={e.endsAt} />
      </div>
      <F name="location" label="Location" defaultValue={e.location} maxLength={200} />
      <F name="description" label="Description" textarea rows={6} defaultValue={e.description} maxLength={20000} />
      <div className="form-row">
        <F name="price" label="Price per person ($)" inputMode="decimal" defaultValue={e.price} hint="0 for a free event." />
        <F name="capacity" label="Spots available" type="number" min={1} defaultValue={e.capacity} hint="Leave blank for no limit." />
      </div>
      <label className="check"><input type="checkbox" name="registrationOpen" defaultChecked={e.registrationOpen} /> Registration is open</label>
    </AdminForm>
  );
}
