"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { PRICING_TIERS } from "@/constants";

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [leadData, setLeadData] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setSubmitted(false);
  };

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setLoading(true);
    try {
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadData.name,
          email: leadData.email,
          project: `INQUIRY FOR ${selectedPlan.name} PLAN (₹${selectedPlan.price})\n\nUser Detail:\nName: ${leadData.name}\nEmail: ${leadData.email}`
        }),
      });

      if (resp.ok) {
        setSubmitted(true);
        setSelectedPlan(null);
        setLeadData({ name: "", email: "" });
      } else {
        alert("Failed to send inquiry. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Navbar />
      
      <section style={{ paddingTop: 140, paddingBottom: 100, px: "5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <FadeIn>
            <div className="section-label" style={{ textAlign: "center" }}>Pricing Models</div>
            <h1 style={{ 
              fontFamily: "var(--font-syne), sans-serif", 
              fontSize: "clamp(2.5rem, 5vw, 3.5rem)", 
              fontWeight: 800, 
              textAlign: "center", 
              marginBottom: 16,
              letterSpacing: "-0.03em"
            }}>
              Flexible Solutions for <span style={{ color: "#0ea5e9" }}>Every Need</span>
            </h1>
            <p style={{ 
              textAlign: "center", 
              color: "#64748b", 
              maxWidth: 600, 
              margin: "0 auto 60px",
              lineHeight: 1.7,
              fontSize: "1.1rem"
            }}>
              Transparent pricing models designed to help students and developers get their projects off the ground with professional support.
            </p>
          </FadeIn>

          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
            gap: 32,
            alignItems: "stretch"
          }}>
            {PRICING_TIERS.map((tier, i) => (
              <FadeIn key={tier.name} delay={i * 0.1}>
                <div style={{ 
                  background: "white", 
                  borderRadius: 24, 
                  border: tier.popular ? `2px solid ${tier.color}` : "1px solid #e2e8f0",
                  padding: "48px 40px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  boxShadow: tier.popular ? "0 20px 40px rgba(14,165,233,0.1)" : "none",
                  transition: "transform 0.3s ease",
                }} className="pricing-card">
                  {tier.popular && (
                    <span style={{
                      position: "absolute", top: 20, right: 20,
                      background: tier.color, color: "white",
                      padding: "4px 12px", borderRadius: 20,
                      fontSize: "0.75rem", fontWeight: 700
                    }}>MOST POPULAR</span>
                  )}
                  
                  <div style={{ marginBottom: 32 }}>
                    <h3 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>{tier.name}</h3>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                      <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "#0f172a" }}>₹{tier.price}</span>
                      <span style={{ color: "#94a3b8", fontWeight: 500 }}>/ project</span>
                    </div>
                  </div>

                  <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 32 }}>{tier.desc}</p>
                  
                  <div style={{ flex: 1, marginBottom: 40 }}>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                      {tier.features.map(feat => (
                        <li key={feat} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, color: "#475569", fontSize: "0.92rem" }}>
                          <span style={{ color: tier.color, fontSize: "1.1rem" }}>✓</span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => handleSelectPlan(tier)}
                    style={{
                      background: tier.popular ? tier.color : "#f1f5f9",
                      color: tier.popular ? "white" : "#0f172a",
                      border: "none",
                      padding: "16px",
                      borderRadius: 14,
                      fontWeight: 700,
                      fontSize: "1rem",
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                    onMouseOver={e => e.currentTarget.style.filter = "brightness(0.95)"}
                    onMouseOut={e => e.currentTarget.style.filter = "none"}
                  >
                    Choose {tier.name}
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>

          {selectedPlan && (
            <div style={{
              position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
              background: "rgba(15,23,42,0.6)", backdropFilter: "blur(8px)",
              display: "flex", alignItems: "center", justifyContent: "center",
              zIndex: 1000, padding: 20
            }} onClick={() => setSelectedPlan(null)}>
              <div style={{
                background: "white", borderRadius: 24, padding: "40px",
                maxWidth: 480, width: "100%", position: "relative",
                boxShadow: "0 32px 64px rgba(0,0,0,0.2)"
              }} onClick={e => e.stopPropagation()}>
                <button 
                  onClick={() => setSelectedPlan(null)}
                  style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", fontSize: "1.2rem", cursor: "pointer", color: "#94a3b8" }}
                >✕</button>
                
                <h3 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>
                  Interested in {selectedPlan.name}?
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.95rem", marginBottom: 24 }}>
                  Leave your details and I'll contact you to discuss the project requirements.
                </p>

                <form onSubmit={handleSubmitInquiry}>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Your Name</label>
                    <input 
                      style={{ width: "100%", padding: "12px", borderRadius: 8, border: "1px solid #e2e8f0" }}
                      placeholder="Rahul Sharma" 
                      value={leadData.name} 
                      onChange={e => setLeadData({ ...leadData, name: e.target.value })} 
                      required 
                    />
                  </div>
                  <div style={{ marginBottom: 24 }}>
                    <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Email Address</label>
                    <input 
                      type="email" 
                      style={{ width: "100%", padding: "12px", borderRadius: 8, border: "1px solid #e2e8f0" }}
                      placeholder="rahul@example.com" 
                      value={leadData.email} 
                      onChange={e => setLeadData({ ...leadData, email: e.target.value })} 
                      required 
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    style={{ 
                      width: "100%", padding: "14px", background: "#0ea5e9", color: "white", 
                      border: "none", borderRadius: 12, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                      opacity: loading ? 0.7 : 1
                    }}
                  >
                    {loading ? "Sending..." : "Submit Inquiry →"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {submitted && (
            <div style={{
              position: "fixed", top: 40, left: "50%", transform: "translateX(-50%)",
              background: "#10b981", color: "white", padding: "14px 28px", borderRadius: 40,
              boxShadow: "0 10px 25px rgba(16,185,129,0.3)", zIndex: 2000, fontWeight: 700
            }}>
              🎉 Inquiry sent successfully!
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
