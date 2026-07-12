import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { TOOLS } from "@/constants";

export const metadata = {
  title: "Tools",
  description:
    "Free software tools built by Shantanu Dhane. Download Windows apps, utilities, and productivity tools — no cost, no subscription.",
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    title: "Tools | Shantanu Dhane",
    description:
      "Free desktop software — no subscriptions, no paywalls. Download, run, done.",
    url: "https://port-iota-steel-61.vercel.app/tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tools | Shantanu Dhane",
    description:
      "Free desktop software — no subscriptions, no paywalls. Download, run, done.",
  },
};

// SoftwareApplication JSON-LD per tool — enables Google software rich results
const toolsJsonLd = TOOLS.map((tool) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: tool.name,
  description: tool.desc,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: tool.platform.join(", "),
  softwareVersion: tool.version,
  fileSize: tool.fileSize,
  downloadUrl: tool.downloadUrl,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Shantanu Dhane",
    url: "https://port-iota-steel-61.vercel.app",
  },
}));


const PLATFORM_ICONS = {
  Windows: "🪟",
  macOS: "🍎",
  Linux: "🐧",
};

export default function ToolsPage() {
  const hasTools = TOOLS.length > 0;

  return (
    <main>
      {toolsJsonLd.map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <Navbar />


      {/* ─── HERO ─── */}
      <section
        style={{
          minHeight: "45vh",
          display: "flex",
          alignItems: "center",
          padding: "120px 5% 60px",
          background: "#f8fafc",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", width: "100%" }}>
          <FadeIn>
            <div className="section-label" style={{ textAlign: "center" }}>
              Free Software
            </div>
            <h1
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#0f172a",
                marginBottom: 20,
              }}
            >
              Tools I{" "}
              <span style={{ color: "#0ea5e9" }}>Built & Ship</span>
            </h1>
            <p
              style={{
                fontSize: "1.05rem",
                color: "#64748b",
                lineHeight: 1.7,
                maxWidth: 500,
                margin: "0 auto",
              }}
            >
              Free desktop software — no subscriptions, no paywalls. Download, run, done.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── TOOLS GRID ─── */}
      <section style={{ padding: "20px 5% 100px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {hasTools ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: 28,
              }}
            >
              {TOOLS.map((tool, i) => (
                <FadeIn key={tool.id} delay={i * 0.08}>
                  <div
                    className="card"
                    style={{
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Color accent top bar */}
                    <div
                      style={{
                        height: 5,
                        background: `linear-gradient(90deg, ${tool.color}, ${tool.color}66)`,
                      }}
                    />

                    <div style={{ padding: "28px 28px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                      {/* Header row */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: 16,
                        }}
                      >
                        <div>
                          <h2
                            style={{
                              fontFamily: "var(--font-syne), sans-serif",
                              fontSize: "1.25rem",
                              fontWeight: 800,
                              color: "#0f172a",
                              marginBottom: 4,
                            }}
                          >
                            {tool.name}
                          </h2>
                          <p style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.5 }}>
                            {tool.tagline}
                          </p>
                        </div>
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: tool.color,
                            background: `${tool.color}14`,
                            padding: "4px 10px",
                            borderRadius: 20,
                            whiteSpace: "nowrap",
                            marginLeft: 12,
                            flexShrink: 0,
                          }}
                        >
                          {tool.version}
                        </span>
                      </div>

                      {/* Description */}
                      <p
                        style={{
                          color: "#475569",
                          fontSize: "0.88rem",
                          lineHeight: 1.7,
                          marginBottom: 20,
                          flex: 1,
                        }}
                      >
                        {tool.desc}
                      </p>

                      {/* Tags */}
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
                        {tool.tags.map((tag) => (
                          <span key={tag} className="chip" style={{ fontSize: "0.72rem" }}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Meta row: platform + size */}
                      <div
                        style={{
                          display: "flex",
                          gap: 16,
                          alignItems: "center",
                          marginBottom: 20,
                          paddingTop: 16,
                          borderTop: "1px solid #f1f5f9",
                        }}
                      >
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          {tool.platform.map((p) => (
                            <span
                              key={p}
                              title={p}
                              style={{
                                fontSize: "0.82rem",
                                color: "#64748b",
                                display: "flex",
                                alignItems: "center",
                                gap: 4,
                              }}
                            >
                              {PLATFORM_ICONS[p]} {p}
                            </span>
                          ))}
                        </div>
                        <span
                          style={{
                            marginLeft: "auto",
                            fontFamily: "monospace",
                            fontSize: "0.78rem",
                            color: "#94a3b8",
                          }}
                        >
                          {tool.fileSize}
                        </span>
                      </div>

                      {/* Action buttons */}
                      <div style={{ display: "flex", gap: 10 }}>
                        <a
                          href={tool.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cta-btn"
                          style={{
                            flex: 1,
                            textAlign: "center",
                            textDecoration: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            padding: "12px 16px",
                            fontSize: "0.9rem",
                          }}
                        >
                          ↓ Download
                        </a>
                        {tool.changelogUrl && (
                          <a
                            href={tool.changelogUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="outline-btn"
                            style={{
                              textDecoration: "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "12px 16px",
                              fontSize: "0.9rem",
                            }}
                          >
                            Changelog
                          </a>
                        )}
                      </div>
                      {tool.virusTotalUrl && (
                        <div style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                          <span style={{ fontSize: "0.85rem" }}>🛡️</span>
                          <a
                            href={tool.virusTotalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontSize: "0.78rem",
                              color: "#16a34a",
                              textDecoration: "none",
                              fontWeight: 600,
                              letterSpacing: "0.015em",
                            }}
                            className="vt-link"
                          >
                            Scan verified clean on VirusTotal
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          ) : (
            /* Empty state — shown until TOOLS has entries */
            <FadeIn>
              <div
                style={{
                  textAlign: "center",
                  padding: "80px 40px",
                  background: "white",
                  borderRadius: 20,
                  border: "1px dashed #cbd5e1",
                  maxWidth: 560,
                  margin: "0 auto",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: 20 }}>🚧</div>
                <h2
                  style={{
                    fontFamily: "var(--font-syne), sans-serif",
                    fontSize: "1.4rem",
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: 10,
                  }}
                >
                  Tools coming soon
                </h2>
                <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.7 }}>
                  First release is in progress. Add entries to{" "}
                  <code
                    style={{
                      background: "#f1f5f9",
                      padding: "2px 6px",
                      borderRadius: 4,
                      fontFamily: "monospace",
                      fontSize: "0.85em",
                    }}
                  >
                    src/constants/index.js → TOOLS
                  </code>{" "}
                  to publish a download card here.
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* ─── HOW TO INSTALL strip ─── */}
      {hasTools && (
        <section style={{ padding: "60px 5%", background: "#f1f5f9" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <FadeIn>
              <div className="section-label" style={{ textAlign: "center" }}>
                Quick Start
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-syne), sans-serif",
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: 800,
                  color: "#0f172a",
                  textAlign: "center",
                  marginBottom: 40,
                  letterSpacing: "-0.02em",
                }}
              >
                How to Install
              </h2>
            </FadeIn>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
              }}
            >
              {[
                { n: "01", icon: "↓", title: "Download", desc: "Click the Download button above to grab the .exe file." },
                { n: "02", icon: "▶", title: "Run", desc: "Double-click the downloaded file. Windows may show a SmartScreen prompt — click 'Run anyway'." },
                { n: "03", icon: "✓", title: "Done", desc: "No installation wizard. The app runs immediately — no dependencies needed." },
              ].map((step) => (
                <FadeIn key={step.n} delay={Number(step.n) * 0.08}>
                  <div className="process-card">
                    <div
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: "#94a3b8",
                        letterSpacing: "0.08em",
                        marginBottom: 10,
                      }}
                    >
                      {step.n}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-syne), sans-serif",
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        color: "#0f172a",
                        marginBottom: 8,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.65 }}>
                      {step.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── REPORT ISSUE / FEEDBACK strip ─── */}
      <section style={{ padding: "48px 5%", background: "#f8fafc", textAlign: "center" }}>
        <FadeIn>
          <p style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
            Found a bug or have a feature request?{" "}
            <a
              href="mailto:shantanudhane29@gmail.com"
              style={{ color: "#0ea5e9", textDecoration: "none", fontWeight: 600 }}
            >
              Email me
            </a>{" "}
            or open an issue on{" "}
            <a
              href="https://github.com/Dev-Santo44"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#0ea5e9", textDecoration: "none", fontWeight: 600 }}
            >
              GitHub
            </a>
            .
          </p>
        </FadeIn>
      </section>

      <Footer />
    </main>
  );
}
