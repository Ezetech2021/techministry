"use client";

import { registerForEvent } from "@/app/sites/[host]/(public)/actions";
import { Field, PublicForm } from "./PublicForm";

export function EventRegistration({ eventId, paid }: { eventId: string; paid: boolean }) {
  return (
    <PublicForm action={registerForEvent} submitLabel={paid ? "Register and pay" : "Register"}>
      {(err) => (
        <>
          <input type="hidden" name="eventId" value={eventId} />
          <Field name="name" label="Your name" required autoComplete="name" error={err.name} />
          <Field name="email" label="Email" type="email" required autoComplete="email" error={err.email} />
          <Field name="quantity" label="Number of people" type="number" min={1} max={10} defaultValue={1} required error={err.quantity} />
        </>
      )}
    </PublicForm>
  );
}
