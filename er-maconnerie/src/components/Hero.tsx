// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Hero — section plein écran d'ouverture
// Photo chantier maçonnerie + overlay vert foncé
// Barre accent dorée en haut, H1 + barre de confiance + 2 CTAs
// ============================================================

import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

export default function Hero() {
  return (
    <section
      id="accueil"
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
        alt="Chantier ER Maçonnerie au Pont-de-Beauvoisin"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center 40%" }}
      />

      {/* ── Overlay gradient sombre (lisibilité du texte) ──── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(17,24,16,0.82) 0%, rgba(17,24,16,0.45) 50%, rgba(17,24,16,0.10) 100%)",
        }}
      />

      {/* ── Barre accent dorée tout en haut ─────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "5px",
          backgroundColor: "var(--color-gold)",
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
          paddingBottom: "0",
        }}
      >
        {/* Eyebrow label */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.7rem, 1.4vw, 0.85rem)",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--color-gold)",
            marginBottom: "1.25rem",
          }}
        >
          Maçonnerie · Le Pont-de-Beauvoisin
        </p>

        {/* H1 — contient "maçonnerie" + "Pont-de-Beauvoisin" pour le SEO */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.6rem, 6vw, 5.2rem)",
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.05,
            maxWidth: "820px",
            marginBottom: "1.25rem",
            whiteSpace: "pre-line",
          }}
        >
          {prospect.tagline}
        </h1>

        {/* Sous-titre services */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "rgba(255,255,255,0.82)",
            fontWeight: 400,
            letterSpacing: "0.03em",
            marginBottom: "2.75rem",
          }}
        >
          {prospect.subtitle}
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            alignItems: "center",
            marginBottom: "0",
          }}
        >
          {/* CTA principal — devis gratuit */}
          <a
            href={`mailto:${prospect.email}?subject=${prospect.cta.mailSubject}`}
            style={{
              display: "inline-block",
              backgroundColor: "var(--color-gold)",
              color: "#ffffff",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "0.9rem 2.25rem",
              borderRadius: "2px",
              letterSpacing: "0.02em",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "var(--color-gold-dark)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "var(--color-gold)")
            }
          >
            Demander un devis gratuit
          </a>

          {/* CTA secondaire — téléphone cliquable */}
          <a
            href={`tel:${prospect.phoneRaw}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "rgba(255,255,255,0.90)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "var(--color-gold)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.90)")
            }
          >
            {/* Icône téléphone SVG inline */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {prospect.phone}
          </a>
        </div>
      </div>

      {/* ── Barre de confiance ──────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          marginTop: "3rem",
          borderTop: "1px solid rgba(212,162,76,0.25)",
          backgroundColor: "rgba(17,24,16,0.75)",
          backdropFilter: "blur(4px)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "1rem clamp(1.5rem, 5vw, 3rem)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem 2.5rem",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {[
            "30 ans d'expérience",
            "Isère & Savoie",
            "Devis gratuit sous 48h",
            "Entreprise familiale",
          ].map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(0.75rem, 1.3vw, 0.875rem)",
                fontWeight: 600,
                color: "var(--color-gold)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {/* Point séparateur sauf pour le premier */}
              {i > 0 && (
                <span
                  style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(212,162,76,0.5)",
                    display: "inline-block",
                    marginRight: "0",
                  }}
                />
              )}
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
