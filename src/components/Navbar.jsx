"use client";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/constants";

export default function Navbar() {
  const [activeNav, setActiveNav] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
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
        <div style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#0f172a", letterSpacing: "-0.02em" }}>
          SD<span style={{ color: "#0ea5e9" }}>.</span>
        </div>
        <div className="nav-desktop" style={{ display: "flex", gap: 4 }}>
          {NAV_LINKS.map(l => (
            <button key={l} className={`nav-link ${activeNav === l ? "active" : ""}`} onClick={() => scrollTo(l)}>{l}</button>
          ))}
        </div>
        <button className="cta-btn" style={{ padding: "8px 20px", fontSize: "0.85rem" }} onClick={() => scrollTo("Connect")}>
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
            <button key={l} className="nav-link" style={{ display: "block", width: "100%", textAlign: "left", marginBottom: 4 }} onClick={() => scrollTo(l)}>{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}
