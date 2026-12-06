import { z } from "zod";

export const churchSettingsSchema = z.object({
  tagline: z.string().trim().max(160).default(""),
  address: z.string().trim().max(200).default(""),
  serviceTimes: z.string().trim().max(300).default(""), // one per line
  phone: z.string().trim().max(40).default(""),
  email: z.union([z.literal(""), z.email()]).default(""),
  facebook: z.string().trim().max(200).default(""),
  youtube: z.string().trim().max(200).default(""),
  timezone: z
    .string()
    .trim()
    .default("America/Chicago")
    .refine((v) => {
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: v });
        return true;
      } catch {
        return false;
      }
    }, "Unknown time zone"),
});

export type ChurchSettings = Partial<z.infer<typeof churchSettingsSchema>>;
