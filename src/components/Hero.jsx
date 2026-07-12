"use client";
import Link from "next/link";
import FadeIn from "./FadeIn";

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 5% 60px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        <div className="hero-grid" style={{ display: "flex", alignItems: "center", gap: 60, justifyContent: "space-between" }}>
          <div style={{ flex: 1, maxWidth: 580 }}>
            <div className="hero-badge" style={{ opacity: 1, animation: "fadeIn 0.6s ease" }}>
              <span className="dot"></span>
              Available for projects · Final Year & Student Startups
            </div>
            <h1 style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#0f172a",
              marginBottom: 20,
            }}>
              I Build <span style={{ color: "#0ea5e9" }}>Final Year Projects</span> &<br />
              Student Startup <span style={{ position: "relative", display: "inline-block" }}>
                MVPs
                <span style={{
                  position: "absolute", bottom: 2, left: 0, right: 0, height: 4,
                  background: "linear-gradient(90deg, #0ea5e9, #6366f1)",
                  borderRadius: 2, opacity: 0.4
                }}></span>
              </span>
            </h1>
            <p style={{ fontSize: "1.05rem", color: "#64748b", lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Need help with your CS/IT project? I'm <strong style={{ color: "#0f172a" }}>Shantanu Dhane</strong> — a dedicated final year project developer specializing in custom academic software and student startup MVPs in India. Get complete source code, report documentation, and submission support.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="cta-btn" onClick={() => scrollTo("Connect")}>Start a Project →</button>
              <Link href="/projects" className="outline-btn" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                View My Work
              </Link>
            </div>
            <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 48 }}>
              {[["15+", "Projects Built"], ["3+", "Years Experience"], ["100%", "Delivery Rate"]].map(([n, l]) => (
                <div className="stat-box" key={l}>
                  <div style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "1.7rem", fontWeight: 800, color: "#0ea5e9" }}>{n}</div>
                  <div style={{ fontSize: "0.75rem", color: "#94a3b8", marginTop: 2, fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: "0 0 380px", position: "relative" }}>
            <div style={{
              width: 340, height: 400, borderRadius: 24,
              background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
              position: "relative", overflow: "hidden",
              boxShadow: "0 32px 80px rgba(14,165,233,0.25)",
              display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 32,
            }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }}></div>
              <div style={{ position: "absolute", top: 40, left: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }}></div>
              <div style={{ position: "absolute", top: 30, right: 30, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", borderRadius: 12, padding: "10px 16px" }}>
                <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>CURRENTLY WORKING ON</div>
                <div style={{ fontSize: "0.85rem", color: "white", fontWeight: 700, marginTop: 2 }}>AI Academic Tools</div>
              </div>
              <div style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "4rem", fontWeight: 800, color: "white", opacity: 0.15, lineHeight: 1, marginBottom: 8 }}>SD</div>
              <div style={{ color: "white", fontWeight: 700, fontSize: "1.1rem" }}>Shantanu Dhane</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", marginTop: 4 }}>Full Stack · AI/ML · Web Dev</div>
              <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
                {["React", "Python", "Node.js"].map(t => (
                  <span key={t} style={{ background: "rgba(255,255,255,0.15)", color: "white", fontSize: "0.72rem", padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{
              position: "absolute", bottom: -20, left: -30,
              background: "white", borderRadius: 14, padding: "14px 18px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)", border: "1px solid #e2e8f0",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>✓</div>
              <div>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#0f172a" }}>Project Delivered!</div>
                <div style={{ fontSize: "0.7rem", color: "#94a3b8" }}>On time, every time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
