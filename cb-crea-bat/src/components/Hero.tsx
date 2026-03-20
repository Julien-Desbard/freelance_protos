// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Hero — section plein écran d'ouverture
// Photo aménagement extérieur + overlay sombre dégradé
// Barre accent verte en haut, H1 + CTA + avis Google (preuve sociale)
// ============================================================

import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

/* Composant étoiles — affiche N étoiles pleines sur 5 */
function Etoiles({ note }: { note: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        gap: "2px",
        color: "#F5C842",
        fontSize: "1rem",
        lineHeight: 1,
      }}
    >
      {/* Génère autant d'étoiles que la note */}
      {Array.from({ length: note }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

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
        alt="Aménagement extérieur réalisé par CB Crea-Bat en Savoie"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center 70%" }}
      />

      {/* ── Overlay gradient sombre (lisibilité du texte) ──── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(26,43,31,0.88) 0%, rgba(26,43,31,0.50) 45%, rgba(26,43,31,0.12) 100%)",
        }}
      />

      {/* ── Barre accent verte tout en haut ──────────────────*/}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "5px",
          backgroundColor: "var(--color-terre)",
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
          padding: "clamp(3rem, 8vw, 6rem) clamp(1.5rem, 5vw, 3rem) 0",
        }}
      >
        {/* Eyebrow label — localisation + niche */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.7rem, 1.3vw, 0.82rem)",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
            marginBottom: "1.25rem",
            opacity: 0.95,
          }}
        >
          Aménagement extérieur · Savoie (73)
        </p>

        {/* H1 — contient mots-clés SEO : aménagement extérieur + terrassement + Savoie */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 5.5vw, 4.8rem)",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
            maxWidth: "860px",
            marginBottom: "1.5rem",
            whiteSpace: "pre-line",
          }}
        >
          {prospect.tagline}
        </h1>

        {/* Sous-titre — description complète des prestations et zone */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
            color: "rgba(255,255,255,0.84)",
            fontWeight: 300,
            letterSpacing: "0.01em",
            lineHeight: 1.65,
            maxWidth: "680px",
            marginBottom: "2.75rem",
          }}
        >
          {prospect.subtitle}
        </p>

        {/* ── CTA principal + téléphone ──────────────────────── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          {/* Bouton devis — ancre vers la section #contact */}
          <a
            href="#contact"
            style={{
              display: "inline-block",
              backgroundColor: "var(--color-accent)",
              color: "#ffffff",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "0.95rem 2.25rem",
              borderRadius: "3px",
              letterSpacing: "0.03em",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "var(--color-accent-dark)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "var(--color-accent)")
            }
          >
            Demander un devis gratuit
          </a>

          {/* Lien téléphone cliquable */}
          <a
            href={`tel:${prospect.phoneRaw}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "rgba(255,255,255,0.90)",
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
              fontWeight: 700,
              letterSpacing: "0.02em",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "var(--color-accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.90)")
            }
          >
            {/* Icône téléphone SVG inline */}
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {prospect.phone}
          </a>
        </div>

        {/* ── Preuve sociale : avis Google ──────────────────── */}
        {/* Affiché sous le CTA pour rassurer un prospect froid */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "flex-start",
            gap: "1rem",
            backgroundColor: "rgba(26,43,31,0.70)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.10)",
            borderRadius: "4px",
            padding: "1rem 1.5rem",
            marginBottom: "0",
            maxWidth: "520px",
          }}
        >
          {/* Guillemet décoratif */}
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "2.5rem",
              color: "var(--color-accent)",
              lineHeight: 1,
              marginTop: "-0.25rem",
              flexShrink: 0,
              opacity: 0.85,
            }}
          >
            &ldquo;
          </span>

          {/* Texte de l'avis + auteur + étoiles */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.82rem, 1.3vw, 0.9rem)",
                color: "rgba(255,255,255,0.88)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.55,
                marginBottom: "0.5rem",
              }}
            >
              {prospect.avisGoogle.citation}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Etoiles note={prospect.avisGoogle.note} />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.65)",
                  letterSpacing: "0.04em",
                }}
              >
                — {prospect.avisGoogle.auteur} · Avis Google
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Barre de confiance en bas du hero ──────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          marginTop: "3rem",
          borderTop: "1px solid rgba(184,98,26,0.20)",
          backgroundColor: "rgba(26,43,31,0.80)",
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
          {/* Quatre indicateurs de confiance */}
          {[
            "Créé en 2020",
            "EURL familiale",
            "Interventions en Savoie",
            "Devis gratuit",
          ].map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.7rem, 1.2vw, 0.82rem)",
                fontWeight: 700,
                color: "var(--color-accent)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {/* Séparateur point — affiché à partir du 2e item */}
              {i > 0 && (
                <span
                  style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(184,98,26,0.45)",
                    display: "inline-block",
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
