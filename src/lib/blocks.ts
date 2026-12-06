import { z } from "zod";

// Page sections a church can add, reorder, and edit. Stored as JSON on each page.
// The editor builds its forms from `blockFields`, and the server validates with `blocksSchema`.

const s = (max: number) => z.string().trim().max(max).default("");
const href = z
  .string()
  .trim()
  .max(300)
  .default("")
  .refine((v) => v === "" || v.startsWith("/") || /^https?:\/\//i.test(v), "Links must start with / or https://");

export const blockSchemas = {
  hero: z.object({ type: z.literal("hero"), heading: s(140), text: s(400), buttonLabel: s(40), buttonHref: href }),
  text: z.object({ type: z.literal("text"), heading: s(140), body: s(5000) }),
  serviceTimes: z.object({ type: z.literal("serviceTimes"), heading: s(140) }),
  features: z.object({
    type: z.literal("features"),
    heading: s(140),
    items: z.array(z.object({ title: s(80), text: s(300) })).max(6).default([]),
  }),
  cta: z.object({ type: z.literal("cta"), heading: s(140), text: s(400), buttonLabel: s(40), buttonHref: href }),
  latestSermons: z.object({ type: z.literal("latestSermons"), heading: s(140), count: z.coerce.number().int().min(1).max(6).default(3) }),
  upcomingEvents: z.object({ type: z.literal("upcomingEvents"), heading: s(140), count: z.coerce.number().int().min(1).max(6).default(3) }),
  giving: z.object({ type: z.literal("giving"), heading: s(140), text: s(400) }),
  video: z.object({ type: z.literal("video"), heading: s(140), url: href }),
};

export const blockSchema = z.discriminatedUnion("type", [
  blockSchemas.hero,
  blockSchemas.text,
  blockSchemas.serviceTimes,
  blockSchemas.features,
  blockSchemas.cta,
  blockSchemas.latestSermons,
  blockSchemas.upcomingEvents,
  blockSchemas.giving,
  blockSchemas.video,
]);
export const blocksSchema = z.array(blockSchema).max(40);

export type Block = z.infer<typeof blockSchema>;
export type BlockType = Block["type"];

export type FieldDef = { key: string; label: string; kind: "text" | "textarea" | "number" | "items" };

export const blockMeta: Record<BlockType, { label: string; fields: FieldDef[]; starter: Block }> = {
  hero: {
    label: "Hero banner",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "text", label: "Text", kind: "textarea" },
      { key: "buttonLabel", label: "Button label", kind: "text" },
      { key: "buttonHref", label: "Button link", kind: "text" },
    ],
    starter: { type: "hero", heading: "Welcome home", text: "Join us this Sunday.", buttonLabel: "Plan a visit", buttonHref: "/plan-a-visit" },
  },
  text: {
    label: "Text",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "body", label: "Body (blank line between paragraphs)", kind: "textarea" },
    ],
    starter: { type: "text", heading: "About us", body: "Tell your story here." },
  },
  serviceTimes: {
    label: "Service times and location",
    fields: [{ key: "heading", label: "Heading", kind: "text" }],
    starter: { type: "serviceTimes", heading: "Join us" },
  },
  features: {
    label: "Three cards",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "items", label: "Cards", kind: "items" },
    ],
    starter: {
      type: "features",
      heading: "Get connected",
      items: [
        { title: "Kids", text: "Safe, fun classes for every age." },
        { title: "Groups", text: "Find people to do life with." },
        { title: "Serve", text: "Use your gifts to help others." },
      ],
    },
  },
  cta: {
    label: "Call to action",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "text", label: "Text", kind: "textarea" },
      { key: "buttonLabel", label: "Button label", kind: "text" },
      { key: "buttonHref", label: "Button link", kind: "text" },
    ],
    starter: { type: "cta", heading: "We'd love to meet you", text: "Let us know you're coming.", buttonLabel: "Plan a visit", buttonHref: "/plan-a-visit" },
  },
  latestSermons: {
    label: "Latest sermons",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "count", label: "How many", kind: "number" },
    ],
    starter: { type: "latestSermons", heading: "Recent messages", count: 3 },
  },
  upcomingEvents: {
    label: "Upcoming events",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "count", label: "How many", kind: "number" },
    ],
    starter: { type: "upcomingEvents", heading: "What's coming up", count: 3 },
  },
  giving: {
    label: "Giving prompt",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "text", label: "Text", kind: "textarea" },
    ],
    starter: { type: "giving", heading: "Give", text: "Your generosity makes ministry possible." },
  },
  video: {
    label: "Video",
    fields: [
      { key: "heading", label: "Heading", kind: "text" },
      { key: "url", label: "YouTube or Vimeo link", kind: "text" },
    ],
    starter: { type: "video", heading: "Watch", url: "" },
  },
};

// Turns a YouTube or Vimeo page link into an embeddable URL. Anything else returns null.
export function embedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v") ?? (u.pathname.startsWith("/live/") ? u.pathname.split("/")[2] : null);
      return id && /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host === "youtu.be") {
      const id = u.pathname.slice(1);
      return /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host === "vimeo.com") {
      const id = u.pathname.split("/")[1];
      return /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    /* not a URL */
  }
  return null;
}

export const slugify = (v: string) =>
  v
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
