// Company details and plans. Edit this one file to change names, contact
// details, and prices across the whole site.
// PLACEHOLDER values are marked; replace them before launch. Plan prices are final (confirmed 6 Dec 2026).

export const site = {
  name: "TechMinistry",
  tagline: "Websites and growth tools for churches and ministries",
  url: "https://www.techministry.com", // PLACEHOLDER: final domain
  email: "hello@techministry.com", // PLACEHOLDER
  salesPhone: "(574) 344-7223",
  supportPhone: "(574) 344-7223",
  city: "", // PLACEHOLDER: e.g. "Dallas, TX"
  legalName: "TechMinistry", // PLACEHOLDER: registered company name
  social: [] as { label: string; href: string }[],
};

export const mainNav = [
  { label: "Websites", href: "/websites" },
  { label: "Plans & Pricing", href: "/pricing" },
  { label: "Platform", href: "/platform" },
  { label: "Resources", href: "/resources" },
  { label: "Growth", href: "/growth" },
  { label: "About", href: "/about" },
];

export type Plan = {
  id: "launch" | "thrive" | "impact" | "grow" | "ascend";
  name: string;
  group: "website" | "growth";
  summary: string;
  bestFor: string;
  monthly: number; // USD per month
  minimumMonths: number;
  savings?: number; // USD per month saved compared with buying each service on its own
  badge?: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    group: "website",
    summary: "You run the site yourself",
    bestFor: "Leaders who like to make their own updates",
    monthly: 65,
    minimumMonths: 6,
    features: [
      "Custom design and build with nothing to pay upfront",
      "Every platform module included",
      "Unlimited pages",
      "Easy self-service editing",
      "Help library and support requests",
      "Hosting, SSL, updates, and daily backups",
    ],
  },
  {
    id: "thrive",
    name: "Thrive",
    group: "website",
    summary: "We look after the site for you",
    bestFor: "Teams who would rather hand the website off",
    monthly: 199,
    minimumMonths: 6,
    badge: "Most popular",
    features: [
      "Everything in Launch",
      "A named account manager",
      "Up to 4 hours of content updates each month",
      "Faster handling of support requests",
      "A monthly site check-up and tune-up",
      "Performance monitoring",
      "A 30-minute planning call each month",
    ],
  },
  {
    id: "impact",
    name: "Impact",
    group: "growth",
    summary: "Website plus search and ads",
    bestFor: "Ministries ready to be found by more local people",
    monthly: 799,
    minimumMonths: 12,
    savings: 948,
    features: [
      "Everything in Thrive",
      "Up to 6 hours of content updates each month",
      "Search and AI-answer optimization",
      "Ad management across the major networks (ad spend billed by each network)",
      "Google Ad Grants setup and management for eligible nonprofits",
      "Monthly results report and a 1-hour planning call",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    group: "growth",
    summary: "A full marketing team on call",
    bestFor: "Ministries investing in steady, long-term growth",
    monthly: 1499,
    minimumMonths: 12,
    savings: 1854,
    badge: "Best value",
    features: [
      "Everything in Impact",
      "Up to 8 hours of content updates each month",
      "Email campaigns and automations",
      "Up to 4 hours of new content written each month",
      "A yearly marketing plan",
      "Social media management",
    ],
  },
  {
    id: "ascend",
    name: "Ascend",
    group: "growth",
    summary: "Senior marketing leadership",
    bestFor: "Organizations that need a part-time marketing director",
    monthly: 3999,
    minimumMonths: 12,
    savings: 4354,
    features: [
      "Everything in Grow",
      "Up to 12 hours of content updates each month",
      "A dedicated marketing strategist",
      "Brand strategy and positioning",
      "Weekly leadership meetings",
    ],
  },
];

export const formatPrice = (usd: number) =>
  usd.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const orgTypes = ["Church", "Ministry", "Nonprofit", "School", "Author or speaker", "Other"] as const;
