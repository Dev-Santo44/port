import FadeIn from "./FadeIn";
import { PROJECTS } from "@/constants";

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "80px 5%", background: "#f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">Work</div>
          <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#0f172a", marginBottom: 12 }}>
            Featured Projects
          </h2>
          <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 500, lineHeight: 1.7, marginBottom: 48 }}>
            Real solutions built for real problems — from academic tools to full-scale platforms.
          </p>
        </FadeIn>
        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div className="card" style={{ overflow: "hidden" }}>
                <div style={{ height: 6, background: `linear-gradient(90deg, ${p.color}, ${p.color}88)` }}></div>
                <div style={{ padding: 28 }}>
                  <span className="chip" style={{ marginBottom: 16 }}>{p.tag}</span>
                  <h3 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: 10, marginTop: 10 }}>{p.title}</h3>
                  <p style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                    {p.tech.map(t => (
                      <span key={t} style={{ fontSize: "0.72rem", fontWeight: 600, color: "#94a3b8", background: "#f1f5f9", padding: "3px 10px", borderRadius: 4 }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" style={{
                      fontSize: "0.82rem", fontWeight: 700, color: "#0ea5e9", textDecoration: "none",
                      display: "flex", alignItems: "center", gap: 4
                    }}>
                      GitHub ↗
                    </a>
                    {p.live !== "#" && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" style={{
                        fontSize: "0.82rem", fontWeight: 700, color: "#22c55e", textDecoration: "none",
                        display: "flex", alignItems: "center", gap: 4
                      }}>
                        Live Demo ↗
                      </a>
                    )}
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
