// Card sets for the tabbed shelves on each marketing page. Built from existing content so text stays in one place.
import type { ShelfItem, ShelfTab } from "@/components/Shelf";
import { formatPrice, plans } from "@/config/site";
import { designs, platformModules, type DesignCategory } from "@/content/marketing";
import { guides, posts, videos } from "@/content/resources";

const tones: [string, string][] = [
  ["#1e4d45", "#2f6f63"], ["#b44f2a", "#d9653b"], ["#22314a", "#3b5378"], ["#5a4a2a", "#a07d3c"], ["#3d2f4f", "#6b5390"], ["#20494f", "#3a8189"],
];
const tone = (i: number) => tones[i % tones.length];

const designItems = (cat: DesignCategory): ShelfItem[] =>
  designs.filter((d) => d.category === cat).map((d, i) => ({
    title: d.name,
    eyebrow: `${d.layout} layout`,
    meta: "Rebuilt around your colors and photos",
    href: "/websites#designs",
    design: d.name,
    dots: [...d.colors],
    wide: i === 1,
  }));

export const designTabs: ShelfTab[] = [
  { label: "Churches", items: designItems("church") },
  { label: "Ministries", items: designItems("ministry") },
  { label: "Nonprofits", items: designItems("nonprofit") },
  { label: "Schools", items: designItems("school") },
];

const planItems = (group: "website" | "growth"): ShelfItem[] =>
  plans.filter((p) => p.group === group).map((p, i) => ({
    title: p.name,
    eyebrow: p.badge ?? p.summary,
    meta: `${formatPrice(p.monthly)}/month · ${p.minimumMonths}-month minimum`,
    href: group === "website" ? "/pricing" : "/growth",
    glyph: formatPrice(p.monthly),
    tone: tone(i + (group === "growth" ? 3 : 0)),
    wide: Boolean(p.badge),
  }));

export const planTabs: ShelfTab[] = [
  { label: "Website plans", items: planItems("website") },
  { label: "Growth plans", items: planItems("growth") },
];

const moduleItems = (ids: string[]): ShelfItem[] =>
  platformModules.filter((m) => ids.includes(m.id)).map((m, i) => ({
    title: m.name,
    eyebrow: "Included",
    meta: m.short,
    href: `/platform#${m.id}`,
    glyph: m.name.split(" ")[0],
    tone: tone(i + ids.length),
    wide: i === 0,
  }));

export const platformTabs: ShelfTab[] = [
  { label: "Content", items: moduleItems(["content", "media", "learning"]) },
  { label: "People", items: moduleItems(["people", "events", "outreach"]) },
  { label: "Giving & hosting", items: moduleItems(["giving", "hosting"]) },
];

export const resourceTabs: ShelfTab[] = [
  { label: "Blog", items: posts.map((p, i) => ({ title: p.title, eyebrow: new Date(`${p.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), meta: p.excerpt, href: `/blog/${p.slug}`, glyph: "Article", tone: tone(i), wide: i === 0 })) },
  { label: "Guides", items: guides.map((g, i) => ({ title: g.title, eyebrow: g.gated ? "Free download" : "Guide", meta: g.summary, href: `/guides/${g.slug}`, glyph: "Guide", tone: tone(i + 2), wide: i === 0 })) },
  { label: "Videos", items: videos.map((v, i) => ({ title: v.title, eyebrow: v.length, meta: v.topic, href: "/videos", glyph: "▶", tone: tone(i + 4), wide: i === 0 })) },
];

export const growthServices: [string, string][] = [
  ["Search and AI answers", "Show up when people search for a church, and in AI-generated answers."],
  ["Ads and Ad Grants", "Search and social ads, plus free Google Ad Grants for eligible nonprofits."],
  ["Social media", "A steady calendar of posts that sound like you."],
  ["Content", "Blog posts, pages, and sermon summaries that bring in visitors."],
  ["Email", "Newsletters and automatic welcome emails for new guests."],
  ["Reporting", "A clear monthly report on what's working."],
];

export const growthTabs: ShelfTab[] = [
  { label: "Services", items: growthServices.map(([t, d], i) => ({ title: t, eyebrow: "Growth service", meta: d, href: "/consultation", glyph: t.split(" ")[0], tone: tone(i), wide: i === 0 })) },
  { label: "Plans", items: planItems("growth") },
  { label: "Local outreach", items: [{ title: "Neighbor Reach", eyebrow: "Local ads", meta: "Invite families near your church to visit.", href: "/neighbor-reach", glyph: "Nearby", tone: tone(5), wide: true }] },
];

export const homeTabs: ShelfTab[] = [
  { label: "Designs", items: designItems("church") },
  { label: "Platform", items: platformModules.map((m, i) => ({ title: m.name, eyebrow: "Included", meta: m.short, href: `/platform#${m.id}`, glyph: m.name.split(" ")[0], tone: tone(i), wide: i === 0 })) },
  { label: "Plans", items: [...planItems("website"), ...planItems("growth")] },
  { label: "Resources", items: resourceTabs.flatMap((t) => t.items.slice(0, 2)).map((it, i) => ({ ...it, wide: i === 0 })) },
];
