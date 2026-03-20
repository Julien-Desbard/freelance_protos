"use client";

import { useState, useEffect } from "react";
import { prospect } from "@/lib/prospect-config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        backgroundColor: scrolled ? "rgba(250, 250, 248, 0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201, 169, 110, 0.15)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: scrolled ? "64px" : "80px",
          transition: "height 0.3s ease",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.25rem",
              fontWeight: 600,
              color: scrolled ? "#1B2A4A" : "#ffffff",
              letterSpacing: "0.02em",
              transition: "color 0.3s ease",
            }}
          >
            {prospect.nameShort}
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.65rem",
              fontWeight: 400,
              color: scrolled ? "#C9A96E" : "rgba(201, 169, 110, 0.9)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              transition: "color 0.3s ease",
            }}
          >
            Avocats en droit social · Paris
          </span>
        </div>

        {/* Nav links — desktop only */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="hidden md:flex"
        >
          {["Expertises", "Équipe", "Approche"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace("é", "e")}`}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: scrolled ? "#1B2A4A" : "rgba(255,255,255,0.85)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: scrolled ? "#ffffff" : "#1B2A4A",
              backgroundColor: scrolled ? "#1B2A4A" : "rgba(250, 250, 248, 0.95)",
              padding: "0.5rem 1.25rem",
              borderRadius: "2px",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
          >
            Prendre rendez-vous
          </a>
        </nav>
      </div>
    </header>
  );
}
