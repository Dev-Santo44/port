"use client";
import { useState } from "react";
import FadeIn from "./FadeIn";

export default function Connect() {
  const [formData, setFormData] = useState({ name: "", email: "", project: "" });
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await resp.json();
      if (!resp.ok) throw new Error(result.error || "Failed to send message");

      setSubmitted(true);
    } catch (err) {
      console.error("Submit Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="connect" style={{ padding: "80px 5% 100px", background: "#f8fafc" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label" style={{ textAlign: "center" }}>Get In Touch</div>
          <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#0f172a", marginBottom: 12, textAlign: "center" }}>
            Let's Build Something<br />
            <span style={{ color: "#0ea5e9" }}>Together</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.7, textAlign: "center", marginBottom: 48, maxWidth: 480, margin: "0 auto 48px" }}>
            Whether you have a full brief or just a rough idea — I'm here to help you figure it out, scope it right, and ship it well.
          </p>
        </FadeIn>

        {submitted ? (
          <FadeIn>
            <div style={{ textAlign: "center", padding: "60px 40px", background: "white", borderRadius: 20, border: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🎉</div>
              <h3 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>Message Received!</h3>
              <p style={{ color: "#64748b" }}>I'll get back to you within 24 hours. Let's make something great.</p>
            </div>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <div style={{ background: "white", borderRadius: 20, border: "1px solid #e2e8f0", padding: "40px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Your Name</label>
                    <input placeholder="Rahul Sharma" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Email Address</label>
                    <input type="email" placeholder="rahul@college.edu" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                  </div>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Tell Me About Your Project</label>
                  <textarea placeholder="I need to build a final year project on... / I have an idea for an app that..." value={formData.project} onChange={e => setFormData({ ...formData, project: e.target.value })} required />
                </div>
                {error && <div style={{ color: "#ef4444", fontSize: "0.85rem", marginBottom: 16 }}>{error}</div>}
                <button type="submit" disabled={loading} className="cta-btn" style={{ width: "100%", padding: "14px", fontSize: "1rem", opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
              <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
                {[
                  ["📧", "shantanudhane29@gmail.com", "mailto:shantanudhane29@gmail.com"],
                  ["💼", "LinkedIn", "https://linkedin.com/in/shantanu-dhane44"],
                  ["🐙", "GitHub", "https://github.com/Dev-Santo44"]
                ].map(([icon, label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.82rem", color: "#94a3b8", display: "flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
                    {icon} {label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
