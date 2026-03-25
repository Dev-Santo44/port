import FadeIn from "./FadeIn";
import { PROCESS } from "@/constants";

export default function Process() {
  return (
    <section id="process" style={{ padding: "80px 5%", background: "#f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">How I Work</div>
          <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#0f172a", marginBottom: 12 }}>
            My Project Process
          </h2>
          <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 500, lineHeight: 1.7, marginBottom: 48 }}>
            A structured, transparent approach — so you always know where your project stands.
          </p>
        </FadeIn>
        <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {PROCESS.map((p, i) => (
            <FadeIn key={p.number} delay={i * 0.1}>
              <div className="process-card">
                <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
                  <div style={{ fontSize: "2rem", lineHeight: 1 }}>{p.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 6 }}>{p.number}</div>
                    <h3 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>{p.title}</h3>
                    <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: 1.7 }}>{p.desc}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
