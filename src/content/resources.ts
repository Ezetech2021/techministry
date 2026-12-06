// Starter resource content. Phase 3 moves this into the database with an editor.

export type Post = { slug: string; title: string; date: string; excerpt: string; body: string[] };

export const posts: Post[] = [
  {
    slug: "five-things-every-church-homepage-needs",
    title: "Five things every church homepage needs",
    date: "2026-11-30",
    excerpt: "Most first-time guests decide whether to visit from your homepage. Here is what they look for.",
    body: [
      "Guests usually visit your website before they visit your building. In a few seconds they want to know when you meet, where you are, and what to expect.",
      "Put service times and your address at the top of the page. Add a short plan-a-visit link for people who want more detail, such as parking, kids check-in, and what to wear.",
      "Show real photos of your people, a link to your latest sermon, and an easy way to give. Keep everything else one click away.",
    ],
  },
  {
    slug: "online-giving-without-the-friction",
    title: "Online giving without the friction",
    date: "2026-11-16",
    excerpt: "Every extra step in a giving form loses people. Here is how to keep it short.",
    body: [
      "A good giving form asks only for what it needs: the amount, the fund, and payment details. Everything else can wait.",
      "Offer recurring giving as a simple choice, not a separate page. Givers who set up a recurring gift give more over a year.",
      "Send a clear receipt right away, and a year-end statement without anyone having to ask.",
    ],
  },
  {
    slug: "who-should-manage-your-church-website",
    title: "Who should manage your church website?",
    date: "2026-11-02",
    excerpt: "Staff, a volunteer, or a partner? A simple way to decide.",
    body: [
      "Many churches hand the website to a willing volunteer. That works until the volunteer moves on and nobody knows the passwords.",
      "Decide who owns the content (usually a staff member) and who owns the technology (often a partner). Write both names down.",
      "Whatever you choose, keep a shared list of logins and a simple monthly checklist so the site never goes stale.",
    ],
  },
];

export type HelpArticle = { slug: string; title: string; body: string[] };
export type HelpTopic = { slug: string; name: string; articles: HelpArticle[] };

export const helpTopics: HelpTopic[] = [
  {
    slug: "getting-started",
    name: "Getting started",
    articles: [
      { slug: "your-launch-timeline", title: "Your launch timeline", body: ["After you choose a plan, we schedule a kickoff call, gather your content, design your site, and review it with you before launch.", "Most sites launch in 3 to 6 weeks."] },
      { slug: "what-to-prepare", title: "What to prepare for kickoff", body: ["Your logo, brand colors, service times, address, staff list, and a few good photos.", "If you have an existing site, send us its address and we will plan the move."] },
    ],
  },
  {
    slug: "support-requests",
    name: "Support requests",
    articles: [
      { slug: "how-to-submit-a-request", title: "How to submit a support request", body: ["Sign in to your client portal and choose New request. Describe what you need and attach any files.", "You will get an email each time we reply."] },
      { slug: "response-times", title: "Response times by plan", body: ["Launch requests are answered in the order received. Thrive and Impact requests get priority. Grow and Ascend requests get our fastest response."] },
    ],
  },
  {
    slug: "domains",
    name: "Domains and email",
    articles: [
      { slug: "connecting-your-domain", title: "Connecting your domain", body: ["You can keep your domain where it is. We send you two DNS records to add, and your site goes live on your address."] },
    ],
  },
  {
    slug: "billing",
    name: "Billing",
    articles: [
      { slug: "how-billing-works", title: "How billing works", body: ["Plans are billed monthly. Each plan has a minimum term, listed on the pricing page.", "Invoices and payment history are in your client portal."] },
    ],
  },
];

export const guides = [
  { slug: "church-website-checklist", title: "The church website checklist", summary: "A one-page list of everything a church website should have.", gated: true },
  { slug: "seo-basics-for-churches", title: "Search basics for churches", summary: "How people find churches online, and simple steps to show up.", gated: false },
  { slug: "planning-your-sermon-library", title: "Planning your sermon library", summary: "How to organize series, speakers, and media so people can find them.", gated: false },
];

export const videos = [
  { slug: "tour-of-the-editor", title: "A tour of the page editor", length: "4 min", topic: "Pages and content" },
  { slug: "adding-a-sermon", title: "Adding a sermon", length: "3 min", topic: "Sermons and media" },
  { slug: "creating-an-event", title: "Creating an event with sign-ups", length: "5 min", topic: "Events" },
];
