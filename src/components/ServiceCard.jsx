import FadeIn from "./FadeIn";

export default function ServiceCard({ service, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div
        className="card"
        style={{ padding: 28, height: "100%", display: "flex", flexDirection: "column", gap: 14 }}
      >
        <div style={{ fontSize: "1.8rem", lineHeight: 1 }}>{service.icon}</div>
        <div>
          <h3
            style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "#0f172a",
              marginBottom: 8,
            }}
          >
            {service.title}
          </h3>
          <p style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.65 }}>{service.desc}</p>
        </div>
        <div style={{ marginTop: "auto" }}>
          <span
            className="chip"
            style={{ fontFamily: "monospace", fontSize: "0.78rem", letterSpacing: "0.02em" }}
          >
            from ₹{service.from}
          </span>
        </div>
      </div>
    </FadeIn>
  );
}
