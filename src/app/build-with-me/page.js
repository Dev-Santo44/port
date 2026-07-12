import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import ServiceCard from "@/components/ServiceCard";
import ServicePricingTable from "@/components/ServicePricingTable";
import FAQAccordion from "@/components/FAQAccordion";
import BuildWithMeContact from "@/components/BuildWithMeContact";
import { SERVICES, PROCESS } from "@/constants";

export const metadata = {
  title: "Build With Me | CS Project & MVP Help",
  description:
    "Need help with your final year CS/IT project or building a student startup MVP? Hire Shantanu Dhane for web development, app development, AI integration, and documentation. Pricing starts at ₹5,000.",
  alternates: {
    canonical: "/build-with-me",
  },
  openGraph: {
    title: "Build With Me | Final Year Project & MVP Developer",
    description:
      "Get expert help with your CS/IT final year project or startup MVP in India. Transparent pricing, full code, report documentation, and submission support.",
    url: "https://shantanudhane.vercel.app/build-with-me",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build With Me | Final Year Project & MVP Developer",
    description:
      "Get expert help with your CS/IT final year project or startup MVP in India. Transparent pricing, full code, report documentation, and submission support.",
  },
};

// Service schema JSON-LD — powers price snippets in Google results
const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Freelance Services by Shantanu Dhane",
  itemListElement: [
    {
      "@type": "Service",
      position: 1,
      name: "Web Development",
      description: "Business sites, portfolios, landing pages, and dashboards — responsive and production-ready.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "8000", priceCurrency: "INR", priceSpecification: { "@type": "UnitPriceSpecification", price: "8000", priceCurrency: "INR", unitText: "project" } },
    },
    {
      "@type": "Service",
      position: 2,
      name: "App Development",
      description: "Single-platform mobile or cross-platform apps with core features and a clean backend.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "20000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 3,
      name: "Web + App Combo",
      description: "A matching website and app built together on a shared backend — one coherent product.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "35000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 4,
      name: "Machine Learning",
      description: "Custom ML features integrated into your existing product — trained, tested, and deployed.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "22000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 5,
      name: "AI Integration",
      description: "Chatbots, automation pipelines, and AI-assisted features wired into your product.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "15000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 6,
      name: "Dataset Creation",
      description: "Collecting, cleaning, and labeling structured data — ready for training or analysis.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "6000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 7,
      name: "Model Training",
      description: "Fine-tune or train models on your proprietary data with full evaluation and handoff.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "25000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 8,
      name: "Tech Strategy",
      description: "Product roadmap, tech-stack advisory, and digital strategy for startups and tech companies.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "10000", priceCurrency: "INR" },
    },
    {
      "@type": "Service",
      position: 9,
      name: "SEO",
      description: "On-page and technical SEO audit, fixes, and ongoing optimisation to rank and retain traffic.",
      provider: { "@type": "Person", name: "Shantanu Dhane" },
      offers: { "@type": "Offer", price: "5000", priceCurrency: "INR", priceSpecification: { "@type": "UnitPriceSpecification", price: "5000", priceCurrency: "INR", unitText: "month" } },
    },
  ],
};

export default function BuildWithMePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <Navbar />

      {/* ─── HERO ─── */}
      <section
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          padding: "120px 5% 80px",
          background: "#f8fafc",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", width: "100%" }}>
          <FadeIn>
            <div
              className="hero-badge"
              style={{ display: "inline-flex", marginBottom: 28, justifyContent: "center" }}
            >
              <span className="dot" />
              Available for freelance work
            </div>
            <h1
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#0f172a",
                marginBottom: 20,
              }}
            >
              Need something{" "}
              <span style={{ color: "#0ea5e9" }}>built?</span>
            </h1>
            <p
              style={{
                fontSize: "1.1rem",
                color: "#64748b",
                lineHeight: 1.7,
                marginBottom: 36,
                maxWidth: 520,
                margin: "0 auto 36px",
              }}
            >
              I build websites, apps, and AI features for founders, startups, and
              small businesses — transparent pricing, clean delivery, no fluff.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="#pricing"
                className="cta-btn"
                style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              >
                See pricing →
              </a>
              <a
                href="#contact"
                className="outline-btn"
                style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              >
                Get in touch
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={{ padding: "80px 5%", background: "#f1f5f9" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div className="section-label">Services</div>
            <h2
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              What I Build
            </h2>
            <p
              style={{
                color: "#64748b",
                fontSize: "1rem",
                maxWidth: 500,
                lineHeight: 1.7,
                marginBottom: 48,
              }}
            >
              Nine service areas across web, mobile, and AI — each scoped and priced
              transparently.
            </p>
          </FadeIn>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.id} service={s} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS (reuse PROCESS data) ─── */}
      <section style={{ padding: "80px 5%", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div className="section-label">Process</div>
            <h2
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              How We Work Together
            </h2>
            <p
              style={{
                color: "#64748b",
                fontSize: "1rem",
                maxWidth: 500,
                lineHeight: 1.7,
                marginBottom: 48,
              }}
            >
              A structured, transparent approach — so you always know where your project stands.
            </p>
          </FadeIn>

          <div
            className="process-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}
          >
            {PROCESS.map((p, i) => (
              <FadeIn key={p.number} delay={i * 0.1}>
                <div className="process-card">
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
                    <div style={{ fontSize: "2rem", lineHeight: 1 }}>{p.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#94a3b8",
                          letterSpacing: "0.08em",
                          marginBottom: 6,
                        }}
                      >
                        {p.number}
                      </div>
                      <h3
                        style={{
                          fontFamily: "var(--font-syne), sans-serif",
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "#0f172a",
                          marginBottom: 10,
                        }}
                      >
                        {p.title}
                      </h3>
                      <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: 1.7 }}>
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING TABLE ─── */}
      <ServicePricingTable />

      {/* ─── FAQ ─── */}
      <FAQAccordion />

      {/* ─── CONTACT ─── */}
      <BuildWithMeContact />

      <Footer />
    </main>
  );
}
