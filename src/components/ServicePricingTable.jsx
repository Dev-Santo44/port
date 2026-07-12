"use client";
import FadeIn from "./FadeIn";
import { SERVICE_PRICING } from "@/constants";

export default function ServicePricingTable() {
  const handleQuote = (row) => {
    // window.location.href preserves the #hash anchor (router.push drops it)
    const param = encodeURIComponent(row.service);
    window.location.href = `/build-with-me?service=${param}#contact`;
  };

  return (
    <section id="pricing" style={{ padding: "80px 5%", background: "#f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">Pricing</div>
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
            Transparent Starting Prices
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "1rem",
              maxWidth: 520,
              lineHeight: 1.7,
              marginBottom: 40,
            }}
          >
            Every price below is a{" "}
            <em>starting point</em> — final quote comes after a short scoping call. All
            projects stay under ₹50,000.
          </p>
        </FadeIn>

        {/* Desktop table */}
        <FadeIn delay={0.1}>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "white",
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
              }}
            >
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                  {["Service", "Starting from", "What's included", "Timeline", ""].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "16px 20px",
                        textAlign: "left",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#94a3b8",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SERVICE_PRICING.map((row, i) => (
                  <tr
                    key={row.id}
                    style={{
                      borderBottom: i < SERVICE_PRICING.length - 1 ? "1px solid #f1f5f9" : "none",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td
                      style={{
                        padding: "18px 20px",
                        fontWeight: 600,
                        color: "#0f172a",
                        fontSize: "0.92rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.service}
                    </td>
                    <td
                      style={{
                        padding: "18px 20px",
                        fontFamily: "monospace",
                        fontWeight: 700,
                        color: "#0ea5e9",
                        fontSize: "0.95rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ₹{row.price}
                    </td>
                    <td
                      style={{
                        padding: "18px 20px",
                        color: "#64748b",
                        fontSize: "0.85rem",
                        lineHeight: 1.5,
                      }}
                    >
                      {row.includes}
                    </td>
                    <td
                      style={{
                        padding: "18px 20px",
                        color: "#94a3b8",
                        fontSize: "0.82rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.timeline}
                    </td>
                    <td style={{ padding: "18px 20px" }}>
                      <button
                        onClick={() => handleQuote(row)}
                        style={{
                          background: "none",
                          border: "1.5px solid #0ea5e9",
                          color: "#0ea5e9",
                          padding: "7px 16px",
                          borderRadius: 20,
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          transition: "all 0.2s",
                          fontFamily: "inherit",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#0ea5e9";
                          e.currentTarget.style.color = "white";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "none";
                          e.currentTarget.style.color = "#0ea5e9";
                        }}
                      >
                        Get a quote →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        {/* Mobile stacked cards (shown only on small screens via inline responsive trick) */}
        <style>{`
          @media (max-width: 640px) {
            .pricing-table-desktop { display: none !important; }
            .pricing-mobile-cards { display: flex !important; }
          }
          @media (min-width: 641px) {
            .pricing-mobile-cards { display: none !important; }
          }
        `}</style>

        <div
          className="pricing-mobile-cards"
          style={{ flexDirection: "column", gap: 16, marginTop: 24, display: "none" }}
        >
          {SERVICE_PRICING.map((row, i) => (
            <FadeIn key={row.id} delay={i * 0.05}>
              <div
                style={{
                  background: "white",
                  borderRadius: 14,
                  border: "1px solid #e2e8f0",
                  padding: 20,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 10,
                  }}
                >
                  <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "0.95rem" }}>
                    {row.service}
                  </span>
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontWeight: 700,
                      color: "#0ea5e9",
                      fontSize: "0.9rem",
                    }}
                  >
                    ₹{row.price}
                  </span>
                </div>
                <p style={{ color: "#64748b", fontSize: "0.83rem", lineHeight: 1.5, marginBottom: 10 }}>
                  {row.includes}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>{row.timeline}</span>
                  <button
                    onClick={() => handleQuote(row)}
                    style={{
                      background: "#0ea5e9",
                      border: "none",
                      color: "white",
                      padding: "7px 14px",
                      borderRadius: 20,
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Get a quote →
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
