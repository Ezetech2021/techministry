import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { audiences } from "@/content/marketing";
import { guides, helpTopics, posts } from "@/content/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/websites", "/pricing", "/platform", "/growth", "/neighbor-reach", "/resources", "/blog", "/guides", "/videos",
    "/help-center", "/domains", "/about", "/reviews", "/contact", "/consultation", "/careers", "/support",
    "/terms", "/privacy", "/billing-policy", "/refund-policy",
    ...Object.keys(audiences).map((a) => `/${a}`),
    ...posts.map((p) => `/blog/${p.slug}`),
    ...guides.filter((g) => !g.gated).map((g) => `/guides/${g.slug}`),
    ...helpTopics.flatMap((t) => [`/help-center/${t.slug}`, ...t.articles.map((a) => `/help-center/${t.slug}/${a.slug}`)]),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
