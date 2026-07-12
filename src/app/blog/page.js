import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { BLOG_POSTS } from "@/constants";

export const metadata = {
  title: "Blog & Case Studies",
  description:
    "Guides, case studies, and tutorials on building custom software projects, startup MVPs, and cost-effective tech stacks for IT & CS students.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Case Studies | Shantanu Dhane",
    description:
      "Guides, case studies, and tutorials on building custom software projects, startup MVPs, and cost-effective tech stacks for IT & CS students.",
    url: "https://port-iota-steel-61.vercel.app/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Case Studies | Shantanu Dhane",
    description:
      "Guides, case studies, and tutorials on building custom software projects, startup MVPs, and cost-effective tech stacks for IT & CS students.",
  },
};

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      {/* ─── HERO ─── */}
      <section
        style={{
          minHeight: "45vh",
          display: "flex",
          alignItems: "center",
          padding: "120px 5% 60px",
          background: "#f8fafc",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", width: "100%" }}>
          <FadeIn>
            <div className="section-label" style={{ textAlign: "center" }}>
              Articles & Case Studies
            </div>
            <h1
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#0f172a",
                marginBottom: 20,
              }}
            >
              Knowledge for{" "}
              <span style={{ color: "#0ea5e9" }}>Builders</span>
            </h1>
            <p
              style={{
                fontSize: "1.05rem",
                color: "#64748b",
                lineHeight: 1.7,
                maxWidth: 550,
                margin: "0 auto",
              }}
            >
              Actionable guides on building academic projects, cost-efficient tech architectures, and launching student MVPs.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── BLOG POSTS LIST ─── */}
      <section style={{ padding: "20px 5% 100px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 36,
            }}
          >
            {BLOG_POSTS.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.1}>
                <article
                  className="card"
                  style={{
                    padding: 32,
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                    <span
                      style={{
                        background: "#e0f2fe",
                        color: "#0369a1",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        padding: "4px 12px",
                        borderRadius: 20,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {post.category}
                    </span>
                    <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>•</span>
                    <span style={{ color: "#64748b", fontSize: "0.85rem" }}>{post.date}</span>
                    <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>•</span>
                    <span style={{ color: "#64748b", fontSize: "0.85rem" }}>{post.readTime}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
                    <h2
                      style={{
                        fontFamily: "var(--font-syne), sans-serif",
                        fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
                        fontWeight: 800,
                        color: "#0f172a",
                        lineHeight: 1.25,
                        cursor: "pointer",
                      }}
                    >
                      {post.title}
                    </h2>
                  </Link>

                  <p style={{ color: "#475569", fontSize: "0.98rem", lineHeight: 1.7 }}>
                    {post.excerpt}
                  </p>

                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                    {post.tags.map((tag) => (
                      <span key={tag} className="chip" style={{ fontSize: "0.72rem" }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: 8 }}>
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{
                        color: "#0ea5e9",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      Read full article →
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
