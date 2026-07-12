import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/constants";

// Statically generate parameters for each blog post slug
export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

// Generate dynamic metadata for the blog post
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | Shantanu Dhane`,
      description: post.excerpt,
      url: `https://port-iota-steel-61.vercel.app/blog/${slug}`,
      type: "article",
      publishedTime: new Date().toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Shantanu Dhane`,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Article JSON-LD Structured Data
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: new Date().toISOString(),
    author: {
      "@type": "Person",
      name: "Shantanu Dhane",
      url: "https://port-iota-steel-61.vercel.app",
    },
    publisher: {
      "@type": "Organization",
      name: "Shantanu Dhane Portfolio",
      logo: {
        "@type": "ImageObject",
        url: "https://port-iota-steel-61.vercel.app/favicon.ico",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://port-iota-steel-61.vercel.app/blog/${slug}`,
    },
  };

  // Convert double newlines to paragraphs/sections for styling
  const sections = post.content.split("\n\n");

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      <article style={{ minHeight: "100vh", padding: "120px 5% 80px", background: "#f8fafc" }}>
        <div style={{ maxWidth: 740, margin: "0 auto" }}>
          <FadeIn>
            {/* Back Button */}
            <div style={{ marginBottom: 32 }}>
              <Link
                href="/blog"
                style={{
                  color: "#64748b",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                ← Back to articles
              </Link>
            </div>

            {/* Post Meta */}
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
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

            {/* Title */}
            <h1
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                color: "#0f172a",
                letterSpacing: "-0.02em",
                marginBottom: 32,
              }}
            >
              {post.title}
            </h1>

            {/* Content body */}
            <div
              style={{
                color: "#334155",
                fontSize: "1.1rem",
                lineHeight: 1.8,
                letterSpacing: "-0.01em",
              }}
            >
              {sections.map((section, idx) => {
                // If section starts with Markdown headers, style them nicely
                if (section.startsWith("### ")) {
                  return (
                    <h3
                      key={idx}
                      style={{
                        fontFamily: "var(--font-syne), sans-serif",
                        fontSize: "1.4rem",
                        fontWeight: 800,
                        color: "#0f172a",
                        marginTop: 40,
                        marginBottom: 16,
                      }}
                    >
                      {section.replace("### ", "")}
                    </h3>
                  );
                }
                if (section.startsWith("1. ") || section.startsWith("- ")) {
                  const items = section.split("\n");
                  return (
                    <ul
                      key={idx}
                      style={{
                        paddingLeft: 24,
                        marginBottom: 24,
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                      }}
                    >
                      {items.map((item, i) => (
                        <li key={i}>
                          {item.replace(/^\d+\.\s+\*\*/, "").replace(/^\-\s+\*\*/, "").replace(/\*\*/g, "")}
                        </li>
                      ))}
                    </ul>
                  );
                }

                // Default paragraph with inline bold styling
                return (
                  <p key={idx} style={{ marginBottom: 24 }}>
                    {section.split("**").map((text, i) =>
                      i % 2 === 1 ? <strong key={i} style={{ color: "#0f172a" }}>{text}</strong> : text
                    )}
                  </p>
                );
              })}
            </div>

            {/* Bottom Call to Action */}
            <div
              style={{
                marginTop: 64,
                padding: 40,
                background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-syne), sans-serif",
                  fontSize: "1.3rem",
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: 12,
                }}
              >
                Need help with your academic project or startup MVP?
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  marginBottom: 24,
                  maxWidth: 500,
                  margin: "0 auto 24px",
                }}
              >
                I build clean, fully documented, and submission-ready web/app/AI projects with guaranteed delivery.
              </p>
              <Link href="/build-with-me" className="cta-btn" style={{ textDecoration: "none" }}>
                Work with me
              </Link>
            </div>
          </FadeIn>
        </div>
      </article>

      <Footer />
    </main>
  );
}
