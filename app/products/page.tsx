import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cost Intelligence",
  description:
    "Cost Intelligence is a restaurant cost intelligence platform by Atharvaa Solutions, designed to turn invoices, recipes and purchasing data into actionable restaurant cost intelligence.",
};

const WORKFLOW = [
  { title: "Capture", desc: "Upload or enter purchasing data through: invoice images, PDF invoices, spreadsheets, CSV files, manual entry." },
  { title: "Normalize", desc: "Convert inconsistent vendor descriptions into a standardized ingredient catalog. Example concept: Different vendor names for the same product should map to one ingredient identity." },
  { title: "Cost", desc: "Calculate: ingredient unit cost, recipe cost, batch preparation cost, finished dish cost, packaging, wastage, configurable operational costs." },
  { title: "Compare", desc: "Track how ingredient prices change: over time, across vendors, across invoice periods." },
  { title: "Alert", desc: "Identify cost increases that may reduce menu margin." },
  { title: "Optimize", desc: "Help operators make better purchasing, recipe, menu and pricing decisions." },
];

const PROCUREMENT = [
  { icon: "ph-chart-line-up", label: "Vendor price history" },
  { icon: "ph-scales", label: "Ingredient price comparison" },
  { icon: "ph-funnel", label: "Unit-price normalization" },
  { icon: "ph-trend-up", label: "Purchase trend visibility" },
  { icon: "ph-bell-ringing", label: "Price-change alerts" },
  { icon: "ph-magnifying-glass", label: "Ingredient sourcing insights" },
];

const MENU_INTEL = [
  { icon: "ph-receipt", label: "Current recipe cost" },
  { icon: "ph-clock-counter-clockwise", label: "Historical recipe cost" },
  { icon: "ph-percent", label: "Estimated food-cost percentage" },
  { icon: "ph-chart-pie", label: "Menu margin tracking" },
  { icon: "ph-warning", label: "Cost-change impact & Margin alerts" },
  { icon: "ph-arrow-circle-up", label: "Higher-margin menu opportunities" },
];

const CATERING = [
  "guest counts", "breakfast menus", "appetizers", "entrées", "desserts",
  "welcome drinks", "tray pricing", "serving quantities", "live cooking charges",
  "service staff", "buffet setup", "chafing / serving equipment costs",
  "historical catering information",
];

const AI_CAPABILITIES = [
  "invoice extraction assistance", "item normalization suggestions", "ingredient mapping",
  "anomaly detection", "unusual price-change detection", "cost trend summaries",
  "menu margin insights", "operational recommendations",
];

const BATCH_FLOW = ["Ingredient Purchases", "Batch Preparation", "Finished Dish", "Menu Margin"];

function FlowRow({ steps, small = false }: { steps: string[]; small?: boolean }) {
  return (
    <div className="process-row">
      {steps.map((step, i) => (
        <span key={step} style={{ display: "contents" }}>
          <div className="process-step" style={small ? { padding: "0.5rem 1rem", fontSize: "0.8rem" } : undefined}>
            {step}
          </div>
          {i < steps.length - 1 && (
            <div className="process-arrow"><i className="ph-bold ph-arrow-right" aria-hidden="true"></i></div>
          )}
        </span>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      {/* PRODUCT HERO */}
      <section className="hero" style={{ minHeight: "auto" }}>
        <div className="hero__content" style={{ textAlign: "center", maxWidth: "820px" }}>
          <span className="hero__eyebrow">Restaurant Intelligence Platform</span>
          <h1 className="hero__title">Cost Intelligence</h1>
          <p className="hero__text" style={{ maxWidth: "760px", marginLeft: "auto", marginRight: "auto" }}>
            Know what every ingredient, preparation and menu item actually costs, and understand
            why that cost is changing.
          </p>
          <div className="hero__ctas" style={{ justifyContent: "center" }}>
            <Link href="/contact?subject=cost-intelligence" className="btn btn--accent">
              Discuss Cost Intelligence
            </Link>
            <a href="#workflow" className="btn btn--outline">See How It Works</a>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section section--alt">
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2>Turning Operational Data Into Structured Cost Intelligence</h2>
          <p>
            Cost Intelligence is being designed to give restaurant operators a unified view of
            purchasing, ingredient prices, recipes, preparation costs, menu margins and catering
            economics. Instead of managing food costs across disconnected invoices, spreadsheets
            and recipe notes, the platform turns operational data into structured cost
            intelligence.
          </p>
          <p>
            <strong>Primary initial market:</strong> Indian restaurants. The architecture is being
            designed to scale to broader restaurant categories over time.
          </p>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="section">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>A structured pipeline that turns raw purchasing activity into decisions operators can act on.</p>
        </div>
        <FlowRow steps={WORKFLOW.map((w) => w.title)} />
        <br />
        <div className="grid-3">
          {WORKFLOW.map((w) => (
            <div className="card section--alt" key={w.title}>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCUREMENT */}
      <section className="section section--alt">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <h3 style={{ color: "var(--color-accent)" }}>Procurement Intelligence</h3>
            <h2>Understand What You Pay, and How It Changes.</h2>
            <p>
              The platform concept supports purchasing information from restaurant vendors and
              retailers such as wholesale distributors, warehouse clubs, restaurant supply vendors,
              and specialty grocery vendors.
            </p>
          </div>
          <div>
            <ul className="capability-list">
              {PROCUREMENT.map((item) => (
                <li key={item.label}>
                  <i className={`ph-bold ${item.icon}`} aria-hidden="true"></i> {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* RECIPE & MENU */}
      <section className="section">
        <div className="grid-2">
          <div>
            <h3 style={{ color: "var(--color-accent)" }}>Recipe &amp; Prep Costing</h3>
            <h2>Cost Beyond the Ingredient List.</h2>
            <p>
              Restaurants often prepare reusable base components before creating final dishes.
              Cost Intelligence is designed to support cost modeling for preparations such as
              onion sauce/base, tomato sauce/base, palak base, kadai preparation, tandoori
              marinade, partially prepared proteins, curry bases and other batch preparations,
              then allow finished dishes to consume those components.
            </p>
            <FlowRow steps={BATCH_FLOW} small />
          </div>
          <div>
            <h3 style={{ color: "var(--color-accent)" }}>Menu Intelligence</h3>
            <h2>See Margin Before It Disappears.</h2>
            <p>Designed to surface information operators can use when evaluating menu pricing and product mix.</p>
            <ul className="capability-list" style={{ marginTop: "1rem" }}>
              {MENU_INTEL.map((item) => (
                <li key={item.label}>
                  <i className={`ph-bold ${item.icon}`} aria-hidden="true"></i> {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CATERING & AI */}
      <section className="section section--alt">
        <div className="grid-2">
          <div className="card">
            <h3 style={{ color: "var(--color-accent)" }}>Catering</h3>
            <h2>Quote Catering With Better Cost Visibility.</h2>
            <p>Help restaurant operators estimate catering economics before committing to a quote. Capabilities are planned to support:</p>
            <ul className="capability-list" style={{ columns: 2, marginTop: "1rem" }}>
              {CATERING.map((item) => (
                <li key={item}><i className="ph-bold ph-check" aria-hidden="true"></i> {item}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 style={{ color: "var(--color-accent)" }}>Product Intelligence / AI</h3>
            <h2>AI Assistance Without Hype.</h2>
            <p>AI assists decision-making rather than replacing operator judgment. Possible capabilities include:</p>
            <ul className="capability-list" style={{ marginTop: "1rem" }}>
              {AI_CAPABILITIES.map((item) => (
                <li key={item}><i className="ph-bold ph-check" aria-hidden="true"></i> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PRODUCT CTA */}
      <section className="section">
        <div style={{ textAlign: "center", background: "var(--color-navy)", padding: "4rem 2rem", borderRadius: "var(--radius-lg)", color: "white" }}>
          <h2 style={{ color: "var(--color-white)" }}>Interested in Cost Intelligence?</h2>
          <p style={{ maxWidth: "700px", margin: "0 auto 2rem auto", fontSize: "clamp(1rem, 1.2vw, 1.125rem)" }}>
            We&apos;re developing Cost Intelligence around the realities of restaurant purchasing,
            recipe costing and margin management. If you operate a restaurant and would like to
            discuss the workflow, we&apos;d like to hear from you.
          </p>
          <Link href="/contact?subject=cost-intelligence" className="btn btn--accent">
            Discuss Cost Intelligence
          </Link>
        </div>
      </section>
    </>
  );
}
