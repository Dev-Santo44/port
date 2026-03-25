import FadeIn from "./FadeIn";
import { SKILLS } from "@/constants";

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "80px 5%", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">Tech Stack</div>
          <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#0f172a", marginBottom: 12 }}>
            What I Build With
          </h2>
          <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 500, lineHeight: 1.7, marginBottom: 48 }}>
            A versatile toolkit spanning frontend, backend, and intelligent systems — ready for whatever your project demands.
          </p>
        </FadeIn>
        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {SKILLS.map((s, i) => (
            <FadeIn key={s.category} delay={i * 0.08}>
              <div className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", color: "#0ea5e9", textTransform: "uppercase", marginBottom: 16 }}>{s.category}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.items.map(item => (
                    <span key={item} className="skill-pill">{item}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
