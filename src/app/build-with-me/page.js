import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import ServiceCard from "@/components/ServiceCard";
import ServicePricingTable from "@/components/ServicePricingTable";
import FAQAccordion from "@/components/FAQAccordion";
import BuildWithMeContact from "@/components/BuildWithMeContact";
import { SERVICES, PROCESS } from "@/constants";

export const metadata = {
  title: "Build With Me | Shantanu Dhane",
  description:
    "Hire Shantanu Dhane for web development, app development, AI integration, ML, SEO and more. Transparent pricing starting from ₹5,000.",
};

export default function BuildWithMePage() {
  return (
    <main>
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
