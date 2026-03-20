// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Hero — section plein écran d'ouverture VertiKALE
// Photo jardin entretenu + overlay sombre dégradé
// Barre accent verte en haut + logo en haut à gauche
// H1 + CTA + téléphone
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
        alt="Espace vert entretenu par VertiKALE en Savoie"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center 60%" }}
      />

      {/* ── Overlay gradient sombre (lisibilité du texte) ──── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(22,32,24,0.90) 0%, rgba(22,32,24,0.50) 45%, rgba(22,32,24,0.15) 100%)",
        }}
      />

      {/* ── Barre accent verte tout en haut ────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "5px",
          backgroundColor: "var(--color-accent)",
        }}
      />

      {/* ── Barre de navigation avec logo ──────────────────── */}
      <div
        style={{
          position: "absolute",
          top: "5px", // juste après la barre accent
          left: 0,
          right: 0,
          zIndex: 20,
          padding: "1.25rem clamp(1.5rem, 5vw, 3rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "rgba(22,32,24,0.45)",
          backdropFilter: "blur(6px)",
        }}
      >
        {/* Logo VertiKALE */}
        <div
          style={{
            position: "relative",
            width: "140px",
            height: "50px",
            flexShrink: 0,
          }}
        >
          <Image
            src={prospect.logo}
            alt="Logo VertiKALE"
            fill
            sizes="140px"
            style={{ objectFit: "contain", objectPosition: "left center" }}
          />
        </div>

        {/* Téléphone dans la nav — visible sur desktop */}
        <a
          href={`tel:${prospect.phoneRaw}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            color: "rgba(255,255,255,0.88)",
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.82rem, 1.4vw, 0.95rem)",
            fontWeight: 700,
            letterSpacing: "0.03em",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color =
              "var(--color-accent)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color =
              "rgba(255,255,255,0.88)")
          }
        >
          {/* Icône téléphone SVG */}
          <svg
            width="15"
            height="15"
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
          Entretien d&apos;espaces verts · Savoie
        </p>

        {/* H1 — contient mots-clés SEO : entretien espaces verts + Savoie */}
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
      </div>

      {/* ── Barre de confiance en bas du hero ──────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          marginTop: "3rem",
          borderTop: "1px solid rgba(92,158,49,0.20)",
          backgroundColor: "rgba(22,32,24,0.80)",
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
            "Avant-Pays savoyard",
            "Terrains difficiles",
            "Particuliers & Professionnels",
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
                    backgroundColor: "rgba(92,158,49,0.45)",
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
