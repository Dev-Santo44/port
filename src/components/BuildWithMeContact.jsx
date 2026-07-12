"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import FadeIn from "./FadeIn";
import { SERVICES } from "@/constants";

function ContactForm() {
  const searchParams = useSearchParams();
  const preService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: preService,
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Sync URL param → form if it changes
  useEffect(() => {
    if (preService) setFormData((f) => ({ ...f, service: preService }));
  }, [preService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const body = {
      name: formData.name,
      email: formData.email,
      project: `SERVICE: ${formData.service || "Not specified"}\nBUDGET: ${formData.budget || "Not specified"}\n\n${formData.message}`,
    };

    try {
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await resp.json();
      if (!resp.ok) throw new Error(result.error || "Failed to send message");
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto" }}>
      <FadeIn>
        <div className="section-label" style={{ textAlign: "center" }}>
          Contact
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
          Ready to build?{" "}
          <span style={{ color: "#0ea5e9" }}>Let's talk.</span>
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "1rem",
            lineHeight: 1.7,
            textAlign: "center",
            marginBottom: 48,
            maxWidth: 480,
            margin: "0 auto 48px",
          }}
        >
          Fill out the form and I'll get back within 24 hours with a scoping questionnaire.
        </p>
      </FadeIn>

      {submitted ? (
        <FadeIn>
          <div
            style={{
              textAlign: "center",
              padding: "60px 40px",
              background: "white",
              borderRadius: 20,
              border: "1px solid #e2e8f0",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>🎉</div>
            <h3
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "1.4rem",
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 8,
              }}
            >
              Message received!
            </h3>
            <p style={{ color: "#64748b" }}>I'll reply within 24 hours. Let's build something great.</p>
          </div>
        </FadeIn>
      ) : (
        <FadeIn delay={0.1}>
          <div
            style={{
              background: "white",
              borderRadius: 20,
              border: "1px solid #e2e8f0",
              padding: "40px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            }}
          >
            <form onSubmit={handleSubmit}>
              {/* Name + Email */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#374151",
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#374151",
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="rahul@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Service + Budget */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#374151",
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1.5px solid #e2e8f0",
                      borderRadius: 8,
                      fontFamily: "inherit",
                      fontSize: "0.95rem",
                      color: formData.service ? "#0f172a" : "#94a3b8",
                      background: "white",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
                    onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#374151",
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    Budget range (optional)
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1.5px solid #e2e8f0",
                      borderRadius: 8,
                      fontFamily: "inherit",
                      fontSize: "0.95rem",
                      color: formData.budget ? "#0f172a" : "#94a3b8",
                      background: "white",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
                    onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                  >
                    <option value="">Not sure yet</option>
                    <option value="Under ₹10,000">Under ₹10,000</option>
                    <option value="₹10,000 – ₹20,000">₹10,000 – ₹20,000</option>
                    <option value="₹20,000 – ₹35,000">₹20,000 – ₹35,000</option>
                    <option value="₹35,000 – ₹50,000">₹35,000 – ₹50,000</option>
                    <option value="Above ₹50,000">Above ₹50,000</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#374151",
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  Tell me about your project
                </label>
                <textarea
                  placeholder="I need to build… / I have an idea for… / I want to add AI to…"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              {error && (
                <div style={{ color: "#ef4444", fontSize: "0.85rem", marginBottom: 16 }}>{error}</div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="cta-btn"
                style={{
                  width: "100%",
                  padding: "14px",
                  fontSize: "1rem",
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {loading ? "Sending…" : "Send Message →"}
              </button>
            </form>

            {/* Quick contact links */}
            <div
              style={{
                marginTop: 24,
                paddingTop: 24,
                borderTop: "1px solid #f1f5f9",
                display: "flex",
                justifyContent: "center",
                gap: 24,
                flexWrap: "wrap",
              }}
            >
              {[
                ["📧", "shantanudhane29@gmail.com", "mailto:shantanudhane29@gmail.com"],
                ["💼", "LinkedIn", "https://linkedin.com/in/shantanu-dhane44"],
                ["🐙", "GitHub", "https://github.com/Dev-Santo44"],
              ].map(([icon, label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "0.82rem",
                    color: "#94a3b8",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    textDecoration: "none",
                  }}
                >
                  {icon} {label}
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      )}
    </div>
  );
}

export default function BuildWithMeContact() {
  return (
    <section id="contact" style={{ padding: "80px 5% 100px", background: "#f8fafc" }}>
      <Suspense fallback={<div style={{ textAlign: "center", color: "#94a3b8" }}>Loading…</div>}>
        <ContactForm />
      </Suspense>
    </section>
  );
}
