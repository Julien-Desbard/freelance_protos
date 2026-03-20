// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Hero — section plein écran d'ouverture
// Image Unsplash de façade en rénovation + overlay slate
// Barre accent copper en haut, titre Manrope 800, 2 CTAs
// ============================================================

import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
      }}
    >
      {/* ── Image de fond ──────────────────────────────────── */}
      <Image
        src={prospect.heroImage}
        alt="Façade de bâtiment ancien en rénovation, échafaudages"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />

      {/* ── Overlay gradient sombre (lisibilité du texte) ──── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(28,43,58,0.92) 0%, rgba(28,43,58,0.65) 50%, rgba(28,43,58,0.30) 100%)",
        }}
      />

      {/* ── Barre accent copper tout en haut ───────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          backgroundColor: "var(--color-copper)",
        }}
      />

      {/* ── Contenu texte ──────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(3rem, 8vw, 6rem) clamp(1.5rem, 5vw, 3rem)",
        }}
      >
        {/* Eyebrow label */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.75rem, 1.5vw, 0.875rem)",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-copper)",
            marginBottom: "1.25rem",
          }}
        >
          {prospect.title}
        </p>

        {/* Titre principal */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.08,
            maxWidth: "800px",
            marginBottom: "1.5rem",
            whiteSpace: "pre-line", /* permet le \n dans le config */
          }}
        >
          {prospect.tagline}
        </h1>

        {/* Sous-titre */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "rgba(255,255,255,0.88)",
            fontWeight: 400,
            marginBottom: "0.6rem",
          }}
        >
          {prospect.subtitle}
        </p>

        {/* Baseline compétences */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.8rem, 1.4vw, 0.95rem)",
            color: "rgba(255,255,255,0.65)",
            fontWeight: 300,
            letterSpacing: "0.04em",
            marginBottom: "2.5rem",
          }}
        >
          {prospect.baseline}
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          {/* CTA principal — scroll vers contact */}
          <a
            href="#contact"
            style={{
              display: "inline-block",
              backgroundColor: "var(--color-copper)",
              color: "#ffffff",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "0.875rem 2rem",
              borderRadius: "3px",
              letterSpacing: "0.02em",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "#d0612d")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "var(--color-copper)")
            }
          >
            Parlons de votre projet
          </a>

          {/* CTA secondaire — scroll vers domaines */}
          <a
            href="#domaines"
            style={{
              display: "inline-block",
              color: "rgba(255,255,255,0.85)",
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
              fontWeight: 400,
              borderBottom: "1px solid rgba(255,255,255,0.4)",
              paddingBottom: "2px",
              transition: "color 0.2s ease, border-color 0.2s ease",
            }}
          >
            Voir mes domaines d&apos;intervention ↓
          </a>
        </div>
      </div>
    </section>
  );
}
