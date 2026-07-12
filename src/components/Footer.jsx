import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#0f172a", padding: "40px 5%", textAlign: "center" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontWeight: 800,
            fontSize: "1.1rem",
            color: "white",
            marginBottom: 20,
          }}
        >
          Shantanu Dhane<span style={{ color: "#0ea5e9" }}>.</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            flexWrap: "wrap",
            marginBottom: 24,
          }}
        >
          {[
            ["Build With Me", "/build-with-me"],
            ["Projects", "/projects"],
            ["Tools", "/tools"],
            ["Blog", "/blog"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="footer-link"
            >
              {label}
            </Link>
          ))}
          {[
            ["GitHub", "https://github.com/Dev-Santo44"],
            ["LinkedIn", "https://linkedin.com/in/shantanu-dhane44"],
            ["Email", "mailto:shantanudhane29@gmail.com"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {label}
            </a>
          ))}
        </div>

        <p style={{ color: "#334155", fontSize: "0.78rem" }}>
          © 2026 Shantanu Dhane · Built for IT &amp; CS students who dare to build.
        </p>
      </div>
    </footer>
  );
}
