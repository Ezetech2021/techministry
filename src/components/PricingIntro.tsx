export function PricingIntro() {
  return (
    <div className="pi">
      <header className="pi-hero">
        <p className="pi-eyebrow">$0 upfront setup &amp; automation</p>
        <h1 className="pi-title">
          Simple, transparent pricing <span className="pi-gold">for every business</span>
        </h1>
        <p className="pi-lead">From custom websites to 24/7 AI workflow automation. Pay over time, zero upfront costs.</p>
      </header>
      <section className="pi-compare" aria-label="Upfront cost comparison">
        <div className="pi-card pi-card-muted">
          <p className="pi-price"><s aria-label="Usually 3 to 12 thousand dollars">$3K–$12K</s></p>
          <p className="pi-tag">Typical upfront agency fee</p>
        </div>
        <div className="pi-card pi-card-hi">
          <p className="pi-price pi-gold">$0</p>
          <p className="pi-tag">Upfront design &amp; automation cost</p>
        </div>
      </section>
      <section className="pi-banner">
        <p className="pi-eyebrow pi-wide">Web + AI automation</p>
        <h2 className="pi-h2">Start with an automated, AI-powered website</h2>
        <p className="pi-lead">Every plan includes a custom web build, automated lead capture, and CRM workflows with zero upfront cost.</p>
      </section>
    </div>
  );
}
