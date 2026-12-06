// Original TechMinistry marketing copy. Nothing here is copied from any other site.

export const platformModules = [
  {
    id: "content",
    name: "Pages and content",
    short: "Unlimited pages, blogs, and forms that anyone on your team can edit.",
    points: [
      "Add, edit and reorder page sections without breaking your design",
      "Menus with as many levels as you need",
      "Several editors, each with the right level of access",
      "Private pages for leaders, members, or volunteers",
    ],
    payoff: "Your website stays current without waiting on a developer.",
  },
  {
    id: "media",
    name: "Sermons and media",
    short: "A searchable sermon library with series, speakers, audio, and video.",
    points: [
      "Series, speakers, scripture, and notes on every message",
      "Livestream and video embeds",
      "Podcast feed for audio messages",
      "Media library for images and downloads",
    ],
    payoff: "People can catch up on Sunday from anywhere, any day of the week.",
  },
  {
    id: "giving",
    name: "Giving and store",
    short: "One-time and recurring gifts, plus a simple store and paid sign-ups.",
    points: [
      "Gifts to any fund, one-time or recurring",
      "Givers can manage their own recurring gifts",
      "Year-end giving statements",
      "Products, promo codes, and paid event tickets",
    ],
    payoff: "Giving takes seconds, and recurring gifts make budgeting easier.",
  },
  {
    id: "events",
    name: "Events",
    short: "A calendar with sign-ups, tickets, check-in, and reminders.",
    points: [
      "Calendar and list views with directions",
      "Free or paid registration",
      "QR-code check-in at the door",
      "Volunteer roles and automatic reminders",
    ],
    payoff: "Events fill up and the sign-up paperwork disappears.",
  },
  {
    id: "people",
    name: "People and groups",
    short: "Member profiles, households, groups, and messaging in one place.",
    points: [
      "Profiles, households, and small groups",
      "Email and text messages to any group",
      "Import and export with spreadsheets",
      "Follow-up reminders so nobody slips through",
    ],
    payoff: "Guests become regulars because someone always follows up.",
  },
  {
    id: "learning",
    name: "Courses",
    short: "Online classes for members, volunteers, and staff.",
    points: [
      "Courses with lessons, quizzes, and certificates",
      "Video, audio, and document lessons",
      "Progress tracking for each learner",
      "Instructor assignments",
    ],
    payoff: "Train volunteers and grow disciples without booking a room.",
  },
  {
    id: "outreach",
    name: "Care and outreach",
    short: "Prayer requests, care requests, and serving opportunities.",
    points: [
      "Prayer wall with private or public requests",
      "Care and assistance request forms",
      "Serving opportunities and sign-ups",
      "Community discussion boards",
    ],
    payoff: "People get help when they need it, and your team sees every request.",
  },
  {
    id: "hosting",
    name: "Hosting and security",
    short: "Fast, secure hosting that we manage for you.",
    points: [
      "SSL certificates and security updates included",
      "Daily backups",
      "Global content delivery for fast pages",
      "Your own domain name",
    ],
    payoff: "No servers to patch and no certificates to renew.",
  },
];

export type DesignCategory = "church" | "ministry" | "nonprofit" | "school";

// Starter designs. Each one is drawn in code from its palette and layout, so no screenshots are needed.
export const designs: { name: string; category: DesignCategory; layout: "split" | "center" | "banner"; colors: [string, string, string] }[] = [
  { name: "Riverbend", category: "church", layout: "split", colors: ["#1F4E5F", "#F2C14E", "#F7F3EA"] },
  { name: "Cornerstone", category: "church", layout: "center", colors: ["#2D2A32", "#E07A5F", "#F4F1DE"] },
  { name: "Morning Light", category: "church", layout: "banner", colors: ["#F6AE2D", "#33658A", "#FFFFFF"] },
  { name: "Gathering Place", category: "church", layout: "split", colors: ["#3D5A40", "#D9BF77", "#FAF7F0"] },
  { name: "Harvest Hill", category: "church", layout: "center", colors: ["#7A3B2E", "#E9C46A", "#FFF8EE"] },
  { name: "Open Door", category: "church", layout: "banner", colors: ["#264653", "#2A9D8F", "#F1FAEE"] },
  { name: "Lantern", category: "ministry", layout: "split", colors: ["#22223B", "#C9ADA7", "#F2E9E4"] },
  { name: "Wellspring", category: "ministry", layout: "center", colors: ["#0B6E4F", "#FFD166", "#F8F9F3"] },
  { name: "Northstar", category: "ministry", layout: "banner", colors: ["#1D3557", "#E63946", "#F1FAEE"] },
  { name: "Common Table", category: "nonprofit", layout: "split", colors: ["#5F0F40", "#FB8B24", "#FFF4E6"] },
  { name: "Neighbors First", category: "nonprofit", layout: "center", colors: ["#386641", "#BC4749", "#F2E8CF"] },
  { name: "Bridgeway", category: "nonprofit", layout: "banner", colors: ["#3A0CA3", "#4CC9F0", "#F8F7FF"] },
  { name: "Mustard Seed", category: "nonprofit", layout: "split", colors: ["#6A994E", "#F2CC8F", "#FDFCF7"] },
  { name: "Academy", category: "school", layout: "center", colors: ["#14213D", "#FCA311", "#F5F5F5"] },
  { name: "Ivy Lane", category: "school", layout: "banner", colors: ["#2B5329", "#C8D5B9", "#FAFAF6"] },
];

export const audiences = {
  "church-websites": {
    label: "Churches",
    title: "Church websites that help guests take their first step",
    intro: "Service times, directions, sermons, giving, and events, all easy to find on any phone.",
    features: [
      ["Plan a visit", "A clear page for first-time guests, with a simple sign-up so you know who is coming."],
      ["Sermon library", "Every message organized by series and speaker, with audio and video."],
      ["Online giving", "One-time and recurring gifts to any fund, built into your site."],
      ["Events and groups", "A calendar with sign-ups, plus a directory of groups people can join."],
    ],
  },
  "ministry-websites": {
    label: "Ministries",
    title: "Ministry websites that carry your message further",
    intro: "Share teaching, raise support, and gather your community in one place.",
    features: [
      ["Teaching library", "Articles, audio, and video in a library people can search."],
      ["Partner support", "Recurring support from partners, with receipts sent automatically."],
      ["Courses", "Online classes with lessons, quizzes, and certificates."],
      ["Email list", "Grow a list of supporters and keep them up to date."],
    ],
  },
  "author-websites": {
    label: "Authors and speakers",
    title: "Websites for Christian authors and speakers",
    intro: "Show your books and talks, take speaking requests, and grow your readership.",
    features: [
      ["Books and resources", "A shop for books, studies, and downloads."],
      ["Speaking requests", "A booking form that collects every detail you need."],
      ["Blog and newsletter", "Publish posts and send them to your readers."],
      ["Media kit", "Your bio, photos, and topics, ready for event hosts."],
    ],
  },
  "nonprofit-websites": {
    label: "Nonprofits",
    title: "Nonprofit websites that turn visitors into supporters",
    intro: "Tell your story, show your impact, and make giving and volunteering simple.",
    features: [
      ["Donations", "One-time and monthly gifts with receipts for donors."],
      ["Volunteers", "Sign-ups for serving opportunities, with reminders."],
      ["Impact stories", "Pages that show the difference supporters make."],
      ["Ad Grants ready", "Built to qualify for free search ads for eligible nonprofits."],
    ],
  },
} as const;

export type AudienceSlug = keyof typeof audiences;

export const pricingFaqs = [
  ["How can there be no upfront design cost?", "Your monthly plan covers the design and build over time. That is why each plan has a minimum term."],
  ["What does the minimum term mean?", "Website plans run for at least 6 months and growth plans for at least 12. After that you can stay month to month."],
  ["Can I change plans later?", "Yes. You can move up at any time. Moving down is available once your minimum term ends."],
  ["Is hosting included?", "Yes. Hosting, SSL, security updates, and daily backups are part of every plan."],
  ["How long does a new site take?", "Most sites launch in 3 to 6 weeks, depending on how quickly content is ready."],
  ["We already have a website. Can you move it?", "Yes. We move your pages, sermons, and media, and set up redirects so old links keep working."],
  ["Is ad spend included?", "No. Ad spend is paid directly to each ad network. Our plans cover the management."],
  ["What are Google Ad Grants?", "A Google program that gives eligible nonprofits free search ads each month. We help you apply and run them."],
] as const;

export const websiteFaqs = [
  ["Will my site work on phones?", "Yes. Every design is built mobile-first and tested on phones, tablets, and desktops."],
  ["Can I use my own colors and logo?", "Yes. Every starter design is rebuilt around your brand, photos, and content."],
  ["Who writes the content?", "You can, or we can help. Thrive and higher plans include monthly content updates."],
  ["Do you build accessible sites?", "Yes. We follow WCAG accessibility guidelines for contrast, headings, and keyboard use."],
] as const;

export const reviews = [
  // SAMPLE reviews. Replace with real, permission-granted reviews before launch.
  { quote: "Sample review: our new site went live in a month and guests now find service times in seconds.", name: "Sample Pastor", org: "Sample Community Church", sample: true },
  { quote: "Sample review: online giving was simple to set up and recurring gifts have grown steadily.", name: "Sample Administrator", org: "Sample Ministry", sample: true },
  { quote: "Sample review: the support team answers quickly and explains things clearly.", name: "Sample Volunteer", org: "Sample Outreach", sample: true },
];

export const stats = [
  ["$0", "Upfront design cost"],
  ["8", "Platform modules included"],
  ["3–6 wks", "Typical time to launch"],
  ["24/7", "Hosting monitoring"],
];

export const values = [
  ["Service first", "We measure success by how well your ministry is served."],
  ["Plain language", "No jargon. We explain technology in everyday words."],
  ["Stewardship", "We help you get the most from every dollar and hour."],
  ["Reliability", "Your site stays up, secure, and backed up."],
];

export const jobs = [
  // PLACEHOLDER openings
  { title: "Website Designer (placeholder)", type: "Remote, full time" },
  { title: "Client Success Manager (placeholder)", type: "Remote, full time" },
];

export const supportTiers = [
  { name: "Standard", plan: "Launch", detail: "Help library plus support requests, answered in order received." },
  { name: "Priority", plan: "Thrive and Impact", detail: "Requests move to the front of the line, with an account manager." },
  { name: "Premier", plan: "Grow and Ascend", detail: "Fastest response plus scheduled strategy time with your team." },
];
