"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_LINKS } from "@/constants";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeNav, setActiveNav] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (l) => {
    setMenuOpen(false);
    if (l === "Projects") {
      router.push("/projects");
      return;
    }
    if (l === "Tools") {
      router.push("/tools");
      return;
    }
    if (l === "Build With Me") {
      router.push("/build-with-me");
      return;
    }
    if (l === "Blog") {
      router.push("/blog");
      return;
    }

    if (pathname !== "/") {
      router.push(`/#${l.toLowerCase()}`);
    } else {
      document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
      setActiveNav(l);
    }
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(248,250,252,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #e2e8f0" : "1px solid transparent",
      transition: "all 0.3s",
      padding: "0 5%",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
         <Link href="/" style={{ textDecoration: "none", fontFamily: "var(--font-syne), sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#0f172a", letterSpacing: "-0.02em" }}>
          SD<span style={{ color: "#0ea5e9" }}>.</span>
        </Link>
        <div className="nav-desktop" style={{ display: "flex", gap: 4 }}>
          {NAV_LINKS.map(l => (
            <button key={l} 
              className={`nav-link ${
                (pathname === "/" && activeNav === l) ||
                (pathname === "/projects" && l === "Projects") ||
                (pathname === "/tools" && l === "Tools") ||
                (pathname === "/build-with-me" && l === "Build With Me") ||
                (pathname.startsWith("/blog") && l === "Blog")
                  ? "active" : ""
              }`} 
              onClick={() => handleNav(l)}>
              {l}
            </button>
          ))}
        </div>
        <button className="cta-btn" style={{ padding: "8px 20px", fontSize: "0.85rem" }} onClick={() => handleNav("Connect")}>
          Let's Build →
        </button>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem", color: "#0f172a", display: "none", alignItems: "center" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-menu" style={{ background: "white", borderTop: "1px solid #e2e8f0", padding: "12px 5%" }}>
          {NAV_LINKS.map(l => (
            <button key={l} className="nav-link" style={{ display: "block", width: "100%", textAlign: "left", marginBottom: 4 }} onClick={() => handleNav(l)}>
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
