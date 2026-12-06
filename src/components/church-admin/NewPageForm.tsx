"use client";

import { createPageAction } from "@/app/sites/[host]/admin/actions";
import { AdminForm, F } from "./AdminForm";

export function NewPageForm() {
  return (
    <AdminForm action={createPageAction} submitLabel="Create page">
      <F name="title" label="Page title" required maxLength={80} />
      <F name="slug" label="Web address (optional)" hint="Letters, numbers and dashes. Leave blank to use the title." maxLength={60} />
    </AdminForm>
  );
}
