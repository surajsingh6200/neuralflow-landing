"use client";
import { useEffect, useRef, useState, useCallback } from "react";

// ─── Pricing Matrix ───────────────────────────────────────────────────────────────

const PRICING_MATRIX = {
  tiers: [
    {
      id: "starter",
      name: "Starter",
      baseRate: 29,
      desc: "Perfect for small teams exploring AI automation.",
      features: ["5 AI Pipelines", "10k API calls/mo", "Basic Analytics", "Email Support"],
    },
    {
      id: "pro",
      name: "Pro",
      baseRate: 79,
      desc: "Built for growing teams that need powerful automation.",
      features: ["Unlimited Pipelines", "500k API calls/mo", "Advanced Analytics", "Priority Support", "Custom Integrations"],
      featured: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      baseRate: 199,
      desc: "Full-scale automation for large organizations.",
      features: ["Everything in Pro", "Unlimited API calls", "Dedicated Support", "SLA Guarantee", "On-Premise Deploy"],
    },
  ],
  currencies: {
    USD: { symbol: "$", tariff: 1.0 },
    INR: { symbol: "₹", tariff: 83.5 },
    EUR: { symbol: "€", tariff: 0.92 },
  },
  annualDiscount: 0.8,
};

function computePrice(baseRate: number, currency: string, isAnnual: boolean): string {
  const tariff = PRICING_MATRIX.currencies[currency as keyof typeof PRICING_MATRIX.currencies].tariff;
  const discount = isAnnual ? PRICING_MATRIX.annualDiscount : 1;
  const raw = baseRate * tariff * discount;
  if (currency === "INR") return Math.round(raw).toLocaleString("en-IN");
  return raw.toFixed(0);
}

// ─── Feature Data ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: "/svgs/cube-16-solid.svg",
    title: "Intelligent Pipeline Engine",
    desc: "Drag-and-drop AI pipelines that auto-scale with your data volume. Zero boilerplate, maximum throughput.",
    tag: "Core",
    span: 5,
  },
  {
    icon: "/svgs/chart-pie.svg",
    title: "Real-Time Analytics Dashboard",
    desc: "Live monitoring across all your data flows with predictive anomaly detection and actionable insights baked in.",
    tag: "Analytics",
    span: 7,
  },
  {
    icon: "/svgs/arrow-path.svg",
    title: "Auto-Sync Integrations",
    desc: "One-click connectors to 200+ tools. Your data stays in sync automatically.",
    tag: "Integrations",
    span: 4,
  },
  {
    icon: "/svgs/cog-8-tooth.svg",
    title: "Smart Automation Rules",
    desc: "Build complex conditional workflows with natural language — no code required.",
    tag: "Automation",
    span: 4,
  },
  {
    icon: "/svgs/arrow-trending-up.svg",
    title: "Growth Intelligence",
    desc: "AI-powered forecasting that surfaces your next best action.",
    tag: "AI",
    span: 4,
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    initials: "SK",
    name: "Suraj Kumar",
    role: "CTO, DataScale Inc.",
    text: "NeuralFlow reduced our data pipeline setup time from weeks to hours. The AI-driven automation is genuinely game-changing for our team.",
  },
  {
    initials: "KK",
    name: "Kunal Kumar",
    role: "Head of Engineering, Finvex",
    text: "The currency-aware pricing and seamless integrations made this a no-brainer. Our automation ROI tripled in the first quarter.",
  },
  {
    initials: "SK",
    name: "Sunny Kumar",
    role: "Founder, Streamlytics",
    text: "Incredible platform. We replaced 3 tools with NeuralFlow and cut our infra spend by 40%. The real-time analytics alone is worth it.",
  },
];

// ─── SVG Icon Component ───────────────────────────────────────────────────────
function Icon({ src, alt, size = 20, style }: { src: string; alt: string; size?: number; style?: React.CSSProperties }) {
  return <img src={src} alt={alt} width={size} height={size} style={style} />;
}

// ─── Pricing Card ─────────────────────────────────────────────────────────────

function PricingCard({
  tier,
  currency,
  isAnnual,
}: {
  tier: (typeof PRICING_MATRIX.tiers)[0];
  currency: string;
  isAnnual: boolean;
}) {
  const sym = PRICING_MATRIX.currencies[currency as keyof typeof PRICING_MATRIX.currencies].symbol;
  const price = computePrice(tier.baseRate, currency, isAnnual);

  // Use refs to update only the price text nodes — no parent rerender
  const priceRef = useRef<HTMLSpanElement>(null);
  const symRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (priceRef.current) priceRef.current.textContent = price;
    if (symRef.current) symRef.current.textContent = sym;
  }, [price, sym]);

  return (
    <article
      className={`pricing-card${tier.featured ? " featured" : ""}`}
      aria-label={`${tier.name} pricing plan`}
    >
      {tier.featured && <div className="featured-badge">Most Popular</div>}
      <p className="tier-name">{tier.name}</p>
      <div className="tier-price-wrap">
        <span className="tier-currency" ref={symRef} aria-hidden="true">{sym}</span>
        <span className="tier-price" ref={priceRef} aria-label={`${price} per month`}>{price}</span>
        <span className="tier-period">/mo</span>
      </div>
      <p className="tier-desc">{tier.desc}</p>
      <ul className="tier-features" aria-label="Features included">
        {tier.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <button
        className={`tier-btn ${tier.featured ? "tier-btn-primary" : "tier-btn-outline"}`}
        aria-label={`Get started with ${tier.name} plan`}
      >
        Get Started
      </button>
    </article>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Home() {
  const [currency, setCurrency] = useState("USD");
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  const hoverIndexRef = useRef<number | null>(null);

  // Track hover on bento cards
  const handleBentoHover = useCallback((idx: number | null) => {
    hoverIndexRef.current = idx;
    setActiveIndex(idx);
  }, []);

  // Resize handler — transfer active index from bento to accordion
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      if (mobile && !isMobile) {
        // Transitioning desktop → mobile: transfer hover context
        if (hoverIndexRef.current !== null) {
          setAccordionOpen(hoverIndexRef.current);
        }
      }
      setIsMobile(mobile);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobile]);

  // Entry loader — complete within 500ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
      // Trigger fade-up animations
      requestAnimationFrame(() => {
        document.querySelectorAll(".fade-up").forEach((el, i) => {
          setTimeout(() => el.classList.add("visible"), i * 60);
        });
      });
    }, 380);
    return () => clearTimeout(timer);
  }, []);

  // Intersection observer for scroll reveals
  useEffect(() => {
    if (!loaded) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade-up:not(.visible)").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loaded]);

  const toggleAccordion = (idx: number) => {
    setAccordionOpen((prev) => (prev === idx ? null : idx));
  };

  // Currency change — isolated to DOM text nodes only via PricingCard refs
  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrency(e.target.value);
  };

  const handleBillingToggle = (annual: boolean) => {
    setIsAnnual(annual);
  };

  return (
    <>
      {/* Page Loader */}
      <div id="page-loader" className={loaded ? "hidden" : ""} aria-hidden="true">
        <div className="loader-ring" />
      </div>

      {/* Navigation */}
      <nav role="navigation" aria-label="Main navigation">
        <div className="nav-logo">
          <Icon src="/svgs/cube-16-solid.svg" alt="" size={22} style={{ filter: "invert(1) sepia(1) saturate(5) hue-rotate(5deg)" }} />
          NeuralFlow
        </div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#testimonials">Customers</a></li>
        </ul>
        <button className="nav-cta" aria-label="Start free trial">Start Free Trial</button>
      </nav>

      {/* Hero */}
      <header className="hero" role="banner">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-badge fade-up">
          <Icon src="/svgs/arrow-trending-up.svg" alt="" size={14} style={{ filter: "invert(1) sepia(1) saturate(5) hue-rotate(5deg)" }} />
          AI-Powered Automation Platform
        </div>
        <h1 className="fade-up">
          Automate Everything.<br />
          <span>Scale Intelligently.</span>
        </h1>
        <p className="hero-sub fade-up">
          NeuralFlow turns complex data workflows into self-running AI pipelines.
          Connect, automate, and scale — without writing a single line of code.
        </p>
        <div className="hero-actions fade-up">
          <button className="btn-primary" aria-label="Get started for free">
            <Icon src="/svgs/arrow-trending-up.svg" alt="" size={16} style={{ filter: "invert(1) brightness(0)" }} />
            Get Started Free
          </button>
          <button className="btn-secondary" aria-label="View live demo">
            <Icon src="/svgs/link.svg" alt="" size={16} style={{ filter: "invert(0.8)" }} />
            Live Demo
          </button>
        </div>
        <div className="hero-stats fade-up" aria-label="Platform statistics">
          <div className="stat">
            <div className="stat-value">10x</div>
            <div className="stat-label">Faster Pipelines</div>
          </div>
          <div className="stat">
            <div className="stat-value">200+</div>
            <div className="stat-label">Integrations</div>
          </div>
          <div className="stat">
            <div className="stat-value">99.9%</div>
            <div className="stat-label">Uptime SLA</div>
          </div>
          <div className="stat">
            <div className="stat-value">50k+</div>
            <div className="stat-label">Active Teams</div>
          </div>
        </div>
      </header>

      {/* Features — Bento Grid / Accordion */}
      <main>
        <section id="features" aria-labelledby="features-heading">
          <p className="section-label fade-up">Core Features</p>
          <h2 className="section-title fade-up" id="features-heading">
            Everything you need to<br />automate at scale
          </h2>
          <p className="section-desc fade-up">
            A unified platform that brings together AI intelligence, real-time data,
            and seamless integrations — all in one place.
          </p>

          {/* Desktop Bento Grid */}
          <div
            className="bento-grid"
            role="list"
            aria-label="Feature highlights"
            style={{
              gridTemplateColumns: "repeat(12, 1fr)",
            }}
          >
            {FEATURES.map((f, i) => (
              <article
                key={f.title}
                className={`bento-card${activeIndex === i ? " active" : ""}`}
                role="listitem"
                style={{ gridColumn: `span ${f.span}` }}
                onMouseEnter={() => handleBentoHover(i)}
                onMouseLeave={() => handleBentoHover(null)}
                aria-label={f.title}
              >
                <div className="bento-icon" aria-hidden="true">
                  <Icon src={f.icon} alt="" size={20} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <span className="bento-tag">{f.tag}</span>
              </article>
            ))}
          </div>

          {/* Mobile Accordion */}
          <div className="accordion" role="list" aria-label="Feature highlights">
            {FEATURES.map((f, i) => {
              const isOpen = accordionOpen === i;
              return (
                <div
                  key={f.title}
                  className={`accordion-item${isOpen ? " open" : ""}`}
                  role="listitem"
                >
                  <button
                    className="accordion-header"
                    onClick={() => toggleAccordion(i)}
                    aria-expanded={isOpen}
                    aria-controls={`accordion-body-${i}`}
                    id={`accordion-header-${i}`}
                  >
                    <div className="accordion-header-left">
                      <div className="accordion-icon-wrap" aria-hidden="true">
                        <Icon src={f.icon} alt="" size={18} />
                      </div>
                      <h3>{f.title}</h3>
                    </div>
                    <img
                      src="/svgs/chevron-down.svg"
                      alt=""
                      className="accordion-chevron"
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className="accordion-body"
                    id={`accordion-body-${i}`}
                    role="region"
                    aria-labelledby={`accordion-header-${i}`}
                  >
                    <div className="accordion-body-inner">
                      {f.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="pricing-section" aria-labelledby="pricing-heading">
          <p className="section-label fade-up">Pricing</p>
          <h2 className="section-title fade-up" id="pricing-heading">
            Transparent, flexible pricing
          </h2>
          <p className="section-desc fade-up" style={{ margin: "0 auto" }}>
            Start free. Scale as you grow. No hidden fees, no surprises.
          </p>

          <div className="pricing-controls fade-up" role="group" aria-label="Pricing options">
            {/* Billing Toggle */}
            <div className="billing-toggle" role="group" aria-label="Billing cycle">
              <button
                className={!isAnnual ? "active" : ""}
                onClick={() => handleBillingToggle(false)}
                aria-pressed={!isAnnual}
              >
                Monthly
              </button>
              <button
                className={isAnnual ? "active" : ""}
                onClick={() => handleBillingToggle(true)}
                aria-pressed={isAnnual}
              >
                Annual
              </button>
              {isAnnual && <span className="annual-badge">Save 20%</span>}
            </div>

            {/* Currency Selector */}
            <div className="currency-select">
              <label htmlFor="currency-pick">
                <Icon src="/svgs/link-solid.svg" alt="" size={14} style={{ filter: "invert(0.7)", verticalAlign: "middle", marginRight: 4 }} />
                Currency:
              </label>
              <select
                id="currency-pick"
                value={currency}
                onChange={handleCurrencyChange}
                aria-label="Select currency"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>

          <div className="pricing-grid fade-up" role="list" aria-label="Pricing plans">
            {PRICING_MATRIX.tiers.map((tier) => (
              <PricingCard
                key={tier.id}
                tier={tier}
                currency={currency}
                isAnnual={isAnnual}
              />
            ))}
          </div>
        </section>

        {/* Social Proof */}
        <section id="testimonials" aria-labelledby="testimonials-heading">
          <p className="section-label fade-up">Testimonials</p>
          <h2 className="section-title fade-up" id="testimonials-heading">
            Loved by engineering teams
          </h2>
          <div className="testimonials fade-up" role="list" aria-label="Customer testimonials">
            {TESTIMONIALS.map((t) => (
              <article key={t.name} className="testimonial-card" role="listitem" aria-label={`Testimonial from ${t.name}`}>
                <div className="testimonial-stars" aria-label="5 star rating">★★★★★</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar" aria-hidden="true">{t.initials}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer role="contentinfo">
        <div className="footer-logo">
          <Icon src="/svgs/cube-16-solid.svg" alt="NeuralFlow" size={18} style={{ filter: "invert(1) sepia(1) saturate(5) hue-rotate(5deg)", verticalAlign: "middle", marginRight: 6 }} />
          NeuralFlow
        </div>
        <p>© 2026 NeuralFlow Inc. All rights reserved. · <a href="/privacy" style={{ color: "var(--mystic-mint)", textDecoration: "none" }}>Privacy</a> · <a href="/terms" style={{ color: "var(--mystic-mint)", textDecoration: "none" }}>Terms</a></p>
      </footer>
    </>
  );
}
