"use client";
import { useState } from "react";
import FadeIn from "./FadeIn";
import { FAQ } from "@/constants";

export default function FAQAccordion() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" style={{ padding: "80px 5%", background: "#f8fafc" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label" style={{ textAlign: "center" }}>
            FAQ
          </div>
          <h2
            style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#0f172a",
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            Common Questions
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "1rem",
              lineHeight: 1.7,
              textAlign: "center",
              marginBottom: 48,
            }}
          >
            Answers to the things people always ask before we start working together.
          </p>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <FadeIn key={i} delay={i * 0.05}>
                <div
                  style={{
                    background: "white",
                    borderRadius: i === 0 ? "14px 14px 0 0" : i === FAQ.length - 1 ? "0 0 14px 14px" : 0,
                    border: "1px solid #e2e8f0",
                    borderBottom: i < FAQ.length - 1 ? "1px solid #f1f5f9" : "1px solid #e2e8f0",
                    overflow: "hidden",
                    transition: "box-shadow 0.2s",
                    boxShadow: isOpen ? "0 4px 16px rgba(0,0,0,0.06)" : "none",
                  }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: "none",
                      border: "none",
                      padding: "20px 24px",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                      fontFamily: "inherit",
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 600,
                        color: "#0f172a",
                        fontSize: "0.95rem",
                        lineHeight: 1.4,
                      }}
                    >
                      {item.q}
                    </span>
                    <span
                      style={{
                        color: "#0ea5e9",
                        fontSize: "1.2rem",
                        fontWeight: 300,
                        lineHeight: 1,
                        flexShrink: 0,
                        transition: "transform 0.25s",
                        display: "inline-block",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      +
                    </span>
                  </button>

                  <div
                    style={{
                      maxHeight: isOpen ? 300 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.35s ease",
                    }}
                  >
                    <p
                      style={{
                        padding: "0 24px 20px",
                        color: "#64748b",
                        fontSize: "0.9rem",
                        lineHeight: 1.7,
                      }}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
