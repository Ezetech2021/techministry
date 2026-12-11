import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import "./home.css";
import { Shelf } from "@/components/Shelf";
import { CrossMark } from "@/components/Logo";
import { DesignThumb } from "@/components/DesignThumb";
import { Reveal } from "@/components/home/Reveal";
import { CountUp } from "@/components/home/CountUp";
import { QuoteCarousel } from "@/components/home/QuoteCarousel";
import { homeTabs } from "@/content/shelves";
import { designs, pricingFaqs, reviews, stats } from "@/content/marketing";
import { plans } from "@/config/site";

const inter = Inter_Tight({ subsets: ["latin"], display: "swap", variable: "--pm-font" });

const ticker = ["Online giving", "Sermon library", "Events and sign-ups", "Groups and messaging", "Mobile-first design", "Search-ready pages", "Daily backups", "Livestream embeds", "Volunteer-friendly editing", "Prayer requests"];

const bento = [
  { t: "Easy to find", d: "Pages built for search, so people nearby find you when they look for a church.", icon: "search" },
  { t: "Connected people", d: "Events, groups, and messages live together, with no extra plugins.", icon: "people" },
  { t: "Sermons all week", d: "A sermon library that keeps Sunday's message going all week.", icon: "play" },
  { t: "Easy for volunteers", d: "Editing anyone on your team can learn in an afternoon.", icon: "edit" },
] as const;

const steps = [
  ["Pick a plan", "Choose a monthly plan and pay your first month. Nothing upfront for design."],
  ["Kickoff call", "We gather your content, photos, and goals."],
  ["Design and review", "We refine it with you until it feels like your church."],
  ["Launch", "Your site goes live on your own domain, usually in 3 to 6 weeks."],
] as const;

const faqs = pricingFaqs.slice(0, 5);

function Icon({ name }: { name: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
      {name === "search" && <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>}
      {name === "people" && <><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><circle cx="17" cy="9" r="2.5" /><path d="M16.5 14c2.4.2 4 1.8 4.5 5" /></>}
      {name === "play" && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3z" /></>}
      {name === "edit" && <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></>}
    </svg>
  );
}

export default function HomePage() {
  const websitePlans = plans.filter((p) => p.group === "website");
  return (
    <div className={`pm ${inter.variable}`}>
      {/* Hero */}
      <section className="pm-hero">
        <div className="pm-glow" aria-hidden="true" />
        <div className="container pm-hero-inner">
          <Reveal><span className="pm-chip"><span className="pm-chip-dot" />Church and ministry websites · $0 upfront</span></Reveal>
          <Reveal delay={80}><h1>A website that welcomes people in, with no upfront design cost.</h1></Reveal>
          <Reveal delay={160}><p className="pm-lead">TechMinistry designs, builds, and hosts your website, with giving, events, and sermons built in. You choose a monthly plan and get back to ministry.</p></Reveal>
          <Reveal delay={240}>
            <form className="pm-capture" action="/consultation" method="get">
              <label htmlFor="pm-email" className="sr-only">Your email</label>
              <input id="pm-email" name="email" type="email" placeholder="Your church email" autoComplete="email" />
              <button type="submit" className="pm-pill pm-pill-light">Book a consultation</button>
            </form>
            <p className="pm-note">Or <Link href="/pricing">see plans and pricing →</Link></p>
          </Reveal>
        </div>
        <Reveal className="container pm-hero-visual" delay={320}>
          <div className="pm-browser">
            <div className="pm-browser-bar"><i /><i /><i /><span /></div>
            <DesignThumb d={designs[0]} />
          </div>
          <div className="pm-float pm-float-a"><span className="pm-float-k">Upfront design</span><strong>$0</strong></div>
          <div className="pm-float pm-float-b"><span className="pm-float-icon">✓</span><span>Giving, events and sermons included</span></div>
        </Reveal>
      </section>

      {/* Ticker */}
      <section className="pm-ticker" aria-label="Included in every plan">
        <div className="pm-ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} aria-hidden={i >= ticker.length}><CrossMark size={18} />{t}</span>
          ))}
        </div>
      </section>

      {/* Feature rows */}
      <section className="pm-section">
        <div className="container">
          <Reveal className="pm-head">
            <h2>Built for the way ministries really work</h2>
            <p>Everything a church website needs, designed around your people and included in every plan.</p>
          </Reveal>

          <div className="pm-feature">
            <Reveal className="pm-card pm-feature-copy">
              <span className="pm-kicker">Simple giving</span>
              <h3>Gifts that take seconds, one-time or recurring.</h3>
              <p>Secure giving to any fund, with recurring gifts givers can manage themselves and year-end statements done for you.</p>
              <Link href="/platform" className="pm-pill">Learn more</Link>
            </Reveal>
            <Reveal className="pm-card pm-feature-visual" delay={120}>
              <div className="pm-widget pm-give">
                <div className="pm-widget-k">Give to</div>
                <div className="pm-give-fund">General fund</div>
                <div className="pm-give-amounts"><span>$25</span><span className="on">$50</span><span>$100</span><span>Other</span></div>
                <div className="pm-give-toggle"><span className="on">Monthly</span><span>One time</span></div>
                <div className="pm-give-btn">Give $50 monthly</div>
              </div>
              <div className="pm-float pm-float-c"><span className="pm-float-icon">↻</span><span>Recurring gifts</span></div>
            </Reveal>
          </div>

          <div className="pm-feature pm-feature-rev">
            <Reveal className="pm-card pm-feature-copy">
              <span className="pm-kicker">Events and groups</span>
              <h3>Fill every event, and keep up with every guest.</h3>
              <p>A calendar with sign-ups, tickets, check-in, and reminders, connected to groups and messaging so nobody slips through.</p>
              <Link href="/platform" className="pm-pill">Learn more</Link>
            </Reveal>
            <Reveal className="pm-card pm-feature-visual" delay={120}>
              <div className="pm-widget pm-events">
                <div className="pm-widget-k">This week</div>
                {[["SUN", "Sunday gathering", "9:00 and 11:00"], ["WED", "Midweek groups", "7:00 pm"], ["SAT", "Serve day", "Sign-ups open"]].map(([d, t, s]) => (
                  <div key={t} className="pm-event"><span className="pm-event-d">{d}</span><span><strong>{t}</strong><small>{s}</small></span><span className="pm-event-go">RSVP</span></div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bento */}
      <section className="pm-section pm-tight">
        <div className="container pm-bento">
          {bento.map((b, i) => (
            <Reveal key={b.t} className="pm-card pm-bento-item" delay={i * 80}>
              <span className="pm-icon"><Icon name={b.icon} /></span>
              <h3>{b.t}</h3>
              <p>{b.d}</p>
            </Reveal>
          ))}
          <Reveal className="pm-card pm-bento-wide">
            <div className="pm-bento-cards" aria-hidden="true">
              {designs.slice(1, 4).map((d) => <div key={d.name} className="pm-mini"><DesignThumb d={d} /></div>)}
            </div>
            <h3>Grows with you</h3>
            <p>The same platform works for 50 people or 5,000.</p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="pm-section pm-tight">
        <div className="container pm-stats">
          {stats.map(([n, l], i) => (
            <Reveal key={l} className="pm-stat" delay={i * 80}>
              <strong><CountUp value={n} /></strong>
              <span>{l}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA with floating steps */}
      <section className="pm-section">
        <div className="container">
          <Reveal className="pm-cta">
            <div className="pm-cta-lines" aria-hidden="true" />
            <div className="pm-cta-copy">
              <h2>We cover the design. You cover the mission.</h2>
              <p>Many agencies ask for thousands of dollars before a site goes live. With TechMinistry, the design and build are part of your monthly plan.</p>
              <Link href="/consultation" className="pm-pill pm-pill-light">Book a free consultation</Link>
            </div>
            <ol className="pm-steps">
              {steps.map(([t, d], i) => (
                <li key={t} className="pm-step" style={{ ["--i" as string]: i }}>
                  <span className="pm-step-n">{i + 1}</span>
                  <span><strong>{t}</strong><small>{d}</small></span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Explore shelf */}
      <section className="pm-section pm-explore">
        <div className="container">
          <Reveal className="pm-head">
            <h2>Everything in one place</h2>
            <p>Designs, platform tools, plans, and resources. Pick a tab to look around.</p>
          </Reveal>
          <Shelf label="Explore TechMinistry" tabs={homeTabs} />
        </div>
      </section>

      {/* Pricing */}
      <section className="pm-section" id="plans">
        <div className="container">
          <Reveal className="pm-head">
            <h2>Pricing that grows with you</h2>
            <p>Start with a self-managed site, hand it to us when you want, and add marketing later. $0 upfront on every plan.</p>
          </Reveal>
          <div className="pm-plans">
            {websitePlans.map((p, i) => {
              const hot = p.badge === "Most popular";
              return (
                <Reveal key={p.id} className={`pm-plan${hot ? " hot" : ""}`} delay={i * 100}>
                  <div className="pm-plan-top">
                    <h3>{p.name}</h3>
                    {p.badge && <span className="pm-badge">{p.badge}</span>}
                  </div>
                  <p className="pm-plan-sum">{p.summary}</p>
                  <div className="pm-price">${p.monthly}<small>/month</small></div>
                  <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <Link href={`/consultation?plan=${p.id}`} className={`pm-pill ${hot ? "pm-pill-light" : ""} pm-block`}>Get started</Link>
                  <p className="pm-term">{p.minimumMonths}-month minimum · $0 upfront design</p>
                </Reveal>
              );
            })}
          </div>
          <p className="pm-center"><Link href="/pricing" className="pm-link">Compare all five plans →</Link></p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="pm-section">
        <div className="container">
          <Reveal className="pm-head"><h2>What ministries say</h2></Reveal>
          <QuoteCarousel items={reviews} />
        </div>
      </section>

      {/* FAQ */}
      <section className="pm-section">
        <div className="container pm-faq-wrap">
          <Reveal className="pm-card pm-faq-art">
            <div className="pm-faq-tile"><CrossMark size={72} /></div>
          </Reveal>
          <Reveal className="pm-faq">
            <h2>Questions, answered</h2>
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}<span aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
        <div className="container pm-center">
          <div className="pm-ask"><span>Can&apos;t find the answer you&apos;re looking for?</span><Link href="/contact" className="pm-pill pm-pill-light">Ask us</Link></div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pm-section pm-final">
        <div className="pm-glow pm-glow-low" aria-hidden="true" />
        <Reveal className="container pm-center">
          <h2>Ready to welcome more people online?</h2>
          <p className="pm-lead">Book a free consultation and we&apos;ll walk through your goals and how the no-upfront-cost plan works.</p>
          <div className="pm-row">
            <Link href="/consultation" className="pm-pill pm-pill-light">Book a consultation</Link>
            <Link href="/pricing" className="pm-pill">See plans</Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
