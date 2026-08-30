import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

function ContactFormWrapper() {
  return (
    <Suspense fallback={<div className="contact-form"><p>Loading form...</p></div>}>
      <ContactForm />
    </Suspense>
  );
}

export const metadata: Metadata = {
  title: "Atharvaa Solutions | Consulting, AI, Talent & Technology Innovation",
};

const SOLUTION_CARDS = [
  {
    icon: "ph-hard-drives",
    title: "Technology Consulting",
    desc: "Design and modernize applications, platforms and digital capabilities with an architecture-first approach focused on scalability, reliability and maintainability.",
    items: [
      "Application Modernization",
      "Cloud Architecture",
      "Enterprise Integration",
      "API & Microservices Strategy",
      "Platform Engineering",
      "Full-Stack Application Development",
      "System Architecture",
      "Digital Transformation",
    ],
  },
  {
    icon: "ph-tree-structure",
    title: "Business & Technology Transformation",
    desc: "Connect business objectives with the technology, workflows and operating models required to execute them.",
    items: [
      "Process Modernization",
      "Technology Strategy",
      "Workflow Optimization",
      "Data-Driven Decision Systems",
      "Solution Architecture",
      "Automation Strategy",
    ],
  },
  {
    icon: "ph-code",
    title: "Engineering & Delivery",
    desc: "Turn strategy into working technology through disciplined engineering, integration and delivery practices.",
    items: [
      "Web Applications",
      "Backend Platforms",
      "Event-Driven Systems",
      "Cloud-Native Development",
      "DevOps & CI/CD",
      "Quality Engineering",
      "Performance Engineering",
    ],
  },
];

const AI_BLOCKS = [
  {
    icon: "ph-brain",
    title: "Generative AI",
    items: [
      "Enterprise LLM integrations",
      "AI assistants",
      "Knowledge retrieval",
      "RAG architectures",
      "Domain-aware AI workflows",
    ],
  },
  {
    icon: "ph-git-branch",
    title: "Agentic & Workflow AI",
    items: [
      "AI workflow orchestration",
      "Multi-step reasoning systems",
      "Human-in-the-loop processes",
      "Intelligent task automation",
      "Agent-enabled business workflows",
    ],
  },
  {
    icon: "ph-lightning",
    title: "Intelligent Automation",
    items: [
      "Process automation",
      "Document intelligence",
      "Operational workflow automation",
      "AI-assisted decision support",
      "Data extraction and normalization",
    ],
  },
  {
    icon: "ph-plugs-connected",
    title: "AI Integration",
    items: [
      "Connect AI to existing enterprise applications",
      "API-based model integration",
      "Secure AI service architectures",
      "Cloud AI platforms",
      "Enterprise data integration",
    ],
  },
  {
    icon: "ph-shield-check",
    title: "Responsible Engineering",
    items: [
      "Observability",
      "Controlled access",
      "Data governance",
      "Security",
      "Human review",
      "Evaluation",
      "Reliability",
    ],
  },
];

const PROCESS_STEPS = ["Discover", "Design", "Engineer", "Integrate", "Measure", "Improve"];

const TALENT_CAPABILITIES = [
  "Technology Staffing",
  "Contract Professionals",
  "Specialized Engineering Talent",
  "Project-Based Talent",
  "AI & Data Specialists",
  "Cloud Professionals",
  "Full-Stack Engineers",
  "Quality & Automation Engineers",
];

const TALENT_AREAS = [
  { icon: "ph-code-block", label: "Java & Enterprise Platforms" },
  { icon: "ph-code-block", label: "Angular / React / Modern Web" },
  { icon: "ph-code-block", label: "Node.js & TypeScript" },
  { icon: "ph-cloud", label: "Cloud & AWS" },
  { icon: "ph-infinity", label: "DevOps" },
  { icon: "ph-database", label: "Data Engineering" },
  { icon: "ph-brain", label: "AI / GenAI" },
  { icon: "ph-robot", label: "QA Automation" },
  { icon: "ph-compass-tool", label: "Architecture" },
];

const INDUSTRIES = [
  { icon: "ph-bank", label: "Financial Services" },
  { icon: "ph-storefront", label: "Retail & Commerce" },
  { icon: "ph-buildings", label: "Restaurants & Hospitality" },
  { icon: "ph-desktop", label: "Enterprise Technology" },
  { icon: "ph-truck", label: "Transportation & Logistics" },
  { icon: "ph-devices", label: "Digital Platforms" },
];

const WHY_PILLARS = [
  {
    icon: "ph-wrench",
    title: "Engineering Mindset",
    desc: "Technology decisions are evaluated through architecture, integration, reliability and operational realities.",
  },
  {
    icon: "ph-brain",
    title: "Practical AI",
    desc: "AI initiatives start with workflows and business problems, not model hype.",
  },
  {
    icon: "ph-arrows-out",
    title: "Flexible Delivery",
    desc: "Support can span consulting, specialized talent and product-oriented engineering.",
  },
  {
    icon: "ph-telescope",
    title: "Long-Term Thinking",
    desc: "Solutions are designed with the next stage of growth in mind, not only the immediate requirement.",
  },
];

const INSIGHTS = [
  "From Generative AI Experiments to Enterprise AI Systems",
  "Why Restaurant Food Cost Is a Data Problem",
  "Building Cost Intelligence From Invoice Data",
  "RAG, Agents and the Enterprise AI Stack",
  "Modernizing Applications Without Rebuilding Everything",
  "When Specialized Talent Beats Permanent Hiring",
];

function CapabilityList({ items, icon = "ph-caret-right" }: { items: string[]; icon?: string }) {
  return (
    <ul className="capability-list">
      {items.map((item) => (
        <li key={item}>
          <i className={`ph-bold ${icon}`} aria-hidden="true"></i> {item}
        </li>
      ))}
    </ul>
  );
}

function ProcessRow({ steps }: { steps: string[] }) {
  return (
    <div className="process-row">
      {steps.map((step, i) => (
        <span key={step} style={{ display: "contents" }}>
          <div className="process-step">{step}</div>
          {i < steps.length - 1 && (
            <div className="process-arrow">
              <i className="ph-bold ph-arrow-right" aria-hidden="true"></i>
            </div>
          )}
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero__content">
          <span className="hero__eyebrow">ATHARVAA SOLUTIONS</span>
          <h1 className="hero__title">
            Intelligence for Business.
            <br />
            Technology for Growth.
          </h1>
          <p className="hero__text">
            Atharvaa Solutions helps organizations modernize technology, access specialized talent
            and turn artificial intelligence into practical business capabilities. From consulting
            and engineering to intelligent products, we focus on solutions designed for real
            operational impact.
          </p>
          <div className="hero__ctas">
            <Link href="/#solutions" className="btn btn--primary">Explore Our Solutions</Link>
            <Link href="/products" className="btn btn--outline">Discover Cost Intelligence</Link>
          </div>
          <div className="hero__capabilities">
            <span><i className="ph-fill ph-check-circle" aria-hidden="true"></i> Consulting</span>
            <span><i className="ph-fill ph-check-circle" aria-hidden="true"></i> AI &amp; Innovation</span>
            <span><i className="ph-fill ph-check-circle" aria-hidden="true"></i> Talent Solutions</span>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero-orbit"></div>
          <Image src="/images/logo.png" alt="" width={280} height={280} priority className="hero-logo" />
        </div>
      </section>

      {/* POSITIONING STRIP */}
      <section className="positioning">
        <h2>Built Across Services, Talent and Products.</h2>
        <p>
          Organizations increasingly need more than a traditional consulting vendor. They need
          technology expertise, access to specialized skills and intelligent products that can turn
          operational data into better decisions. Atharvaa Solutions is being built around that
          intersection.
        </p>
        <div className="positioning__labels">
          <span className="label-tag">Technology Consulting</span>
          <span className="label-tag">AI Solutions</span>
          <span className="label-tag">Talent Enablement</span>
          <span className="label-tag">Product Innovation</span>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="section section--alt">
        <div className="section-header">
          <h2>Solve Today. Build for Tomorrow.</h2>
          <p>
            We work across technology strategy, implementation, automation and business
            transformation, connecting technical execution with measurable business priorities.
          </p>
        </div>
        <div className="grid-3">
          {SOLUTION_CARDS.map((card) => (
            <div className="card" key={card.title}>
              <i className={`ph-bold ${card.icon}`} aria-hidden="true"></i>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <CapabilityList items={card.items} />
            </div>
          ))}
        </div>
      </section>

      {/* AI & INNOVATION */}
      <section id="ai" className="section section--dark">
        <div className="section-header">
          <h2>AI Should Solve a Business Problem, Not Become One.</h2>
          <p>
            Atharvaa Solutions approaches AI as an engineering and business capability. We design
            intelligent systems around real workflows, trusted data and measurable operational
            needs rather than adding AI simply because it is available.
          </p>
        </div>
        <div className="grid-3">
          {AI_BLOCKS.map((block) => (
            <div className="card card--dark" key={block.title}>
              <i className={`ph-bold ${block.icon}`} aria-hidden="true"></i>
              <h3>{block.title}</h3>
              <CapabilityList items={block.items} />
            </div>
          ))}
        </div>

        <div className="section-header" style={{ marginTop: "6rem", marginBottom: "2rem" }}>
          <h2>Innovation Becomes Valuable When It Reaches Operations.</h2>
          <p>
            Our goal is not simply to prototype emerging technology. We focus on translating
            innovation into systems that can operate inside real businesses, where reliability,
            security, economics and user adoption matter as much as technical capability.
          </p>
        </div>
        <ProcessRow steps={PROCESS_STEPS} />
      </section>

      {/* TALENT */}
      <section id="talent" className="section section--alt">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <h2>Specialized Talent for Technology That Cannot Wait.</h2>
            <p>
              Technology initiatives often depend on expertise that organizations need faster than
              traditional hiring cycles can provide. Atharvaa Solutions helps connect organizations
              with specialized technology professionals aligned to project requirements and
              delivery goals.
            </p>
            <br />
            <h3>Capabilities:</h3>
            <CapabilityList items={TALENT_CAPABILITIES} icon="ph-check" />
          </div>
          <div className="card">
            <h3>Talent Areas</h3>
            <ul className="capability-list">
              {TALENT_AREAS.map((area) => (
                <li key={area.label}>
                  <i className={`ph-bold ${area.icon}`} aria-hidden="true"></i> {area.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PRODUCTS TEASER */}
      <section id="products" className="section">
        <div className="section-header">
          <h2>We Don&apos;t Only Recommend Technology. We Build It.</h2>
          <p>
            Our product initiatives are designed around operational problems we believe software
            and artificial intelligence can solve more effectively.
          </p>
        </div>
        <div className="card" style={{ border: "2px solid var(--color-primary)", textAlign: "center" }}>
          <span className="hero__eyebrow">Restaurant Intelligence Platform</span>
          <h2>Cost Intelligence</h2>
          <p style={{ fontSize: "clamp(1rem, 1.2vw, 1.125rem)", maxWidth: "720px", margin: "0 auto 1.5rem auto" }}>
            Turn invoices, recipes and purchasing data into actionable restaurant cost
            intelligence. Know what every ingredient, preparation and menu item actually costs,
            and understand why that cost is changing.
          </p>
          <Link href="/products" className="btn btn--primary">
            Explore Cost Intelligence
            <i className="ph-bold ph-arrow-right" style={{ marginLeft: "0.5rem" }} aria-hidden="true"></i>
          </Link>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="section section--alt">
        <div className="section-header">
          <h2>Technology Expertise Across Complex Environments</h2>
          <p>Solutions can be applied across...</p>
        </div>
        <div className="grid-3">
          {INDUSTRIES.map((industry) => (
            <div
              className="card text-center"
              key={industry.label}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
            >
              <i className={`ph-bold ${industry.icon}`} style={{ fontSize: "3rem", color: "var(--color-primary)", marginBottom: "1rem" }} aria-hidden="true"></i>
              <h4 style={{ margin: 0, fontSize: "1.25rem" }}>{industry.label}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* WHY ATHARVAA */}
      <section className="section">
        <div className="section-header">
          <h2>Built Around the Intersection of Expertise and Execution.</h2>
        </div>
        <div className="grid-2">
          {WHY_PILLARS.map((pillar) => (
            <div className="card" key={pillar.title}>
              <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <i className={`ph-bold ${pillar.icon}`} style={{ color: "var(--color-accent)", fontSize: "1.5rem", margin: 0 }} aria-hidden="true"></i>
                {pillar.title}
              </h3>
              <p>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section section--alt">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <h2>About Atharvaa Solutions</h2>
            <p>
              Atharvaa Solutions LLC is a Virginia-based technology company focused on consulting,
              specialized talent, artificial intelligence and software innovation.
            </p>
            <p>
              Our vision is to build an organization where consulting expertise and product
              engineering reinforce one another: client challenges generate deeper operational
              understanding, while product development creates reusable intelligence that can solve
              recurring industry problems.
            </p>
            <p>
              We are building for the long term, with an emphasis on responsible engineering,
              trusted relationships and technology that creates practical value.
            </p>
          </div>
          <div
            className="card"
            style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}
          >
            <i className="ph-bold ph-globe-hemisphere-east" style={{ fontSize: "5rem", color: "var(--color-accent)" }} aria-hidden="true"></i>
            <h2>Built in Virginia. Designed Without Borders.</h2>
            <p>
              Our long-term vision is to create technology services and intelligent products
              capable of supporting organizations across industries and geographies.
            </p>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="section">
        <div className="section-header">
          <h2>Ideas We Are Exploring</h2>
        </div>
        <div className="grid-3">
          {INSIGHTS.map((insight) => (
            <div className="card" key={insight} style={{ position: "relative" }}>
              <span
                style={{
                  position: "absolute", top: "1rem", right: "1rem",
                  background: "var(--color-light-bg)", color: "var(--color-primary)",
                  padding: "0.25rem 0.75rem", borderRadius: "1rem",
                  fontSize: "0.75rem", fontWeight: 600,
                }}
              >
                Coming Soon
              </span>
              <h4 style={{ marginTop: "1.5rem", fontSize: "1.25rem" }}>{insight}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section section--alt">
        <div className="grid-2" style={{ maxWidth: "1000px", margin: "0 auto", alignItems: "center" }}>
          <div>
            <h2>Let&apos;s Build Something Valuable.</h2>
            <p style={{ fontSize: "clamp(1rem, 1.2vw, 1.125rem)" }}>
              Whether you&apos;re modernizing technology, exploring AI, looking for specialized
              talent or interested in Cost Intelligence, start the conversation here.
            </p>
          </div>
          <ContactFormWrapper />
        </div>
      </section>
    </>
  );
}
