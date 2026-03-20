// ============================================================
// "use client" requis pour les hover handlers
"use client";

// Hero — section plein écran
// Image chantier + overlay bleu nuit + barre accent ambre
// H1 + sous-titre + 2 CTAs (devis + téléphone)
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
      {/* Image de fond */}
      <Image
        src={prospect.heroImage}
        alt="Chantier CIC Rhône-Alpes — étanchéité et résine"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center 35%" }}
      />

      {/* Overlay gradient sombre */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(15,32,64,0.90) 0%, rgba(15,32,64,0.55) 45%, rgba(15,32,64,0.15) 100%)",
        }}
      />

      {/* Barre accent ambre en haut */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          backgroundColor: "var(--color-amber)",
        }}
      />

      {/* Contenu texte */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 2.5rem) 0",
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.7rem, 1.3vw, 0.8rem)",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--color-amber)",
            marginBottom: "1.25rem",
          }}
        >
          Spécialiste depuis 1999 · Nord-Isère · Rhône-Alpes
        </p>

        {/* H1 */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 5.5vw, 4.8rem)",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.08,
            maxWidth: "780px",
            marginBottom: "1.5rem",
            whiteSpace: "pre-line",
          }}
        >
          {prospect.tagline}
        </h1>

        {/* Sous-titre */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
            color: "rgba(255,255,255,0.80)",
            fontWeight: 400,
            maxWidth: "600px",
            lineHeight: 1.6,
            marginBottom: "2.5rem",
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
          }}
        >
          {/* CTA principal */}
          <a
            href="#contact"
            style={{
              display: "inline-block",
              backgroundColor: "var(--color-amber)",
              color: "#ffffff",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(0.875rem, 1.4vw, 0.95rem)",
              padding: "0.9rem 2.25rem",
              borderRadius: "3px",
              letterSpacing: "0.02em",
              transition: "background-color 0.2s ease, transform 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-amber-dark)";
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-amber)";
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
            }}
          >
            Demander un devis gratuit
          </a>

          {/* CTA secondaire — téléphone */}
          <a
            href={`tel:${prospect.phoneRaw}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "rgba(255,255,255,0.88)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              padding: "0.9rem 0",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.88)")
            }
          >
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

      {/* Bande badges de confiance en bas du hero */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          marginTop: "3.5rem",
          backgroundColor: "rgba(15,32,64,0.80)",
          backdropFilter: "blur(6px)",
          borderTop: "1px solid rgba(245,158,11,0.20)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "1.1rem clamp(1.5rem, 5vw, 2.5rem)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem 2rem",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {[
            "✓ Qualibat 3211 & 6232",
            "✓ RGE certifié",
            "✓ Garantie décennale",
            "✓ Diagnostic gratuit",
            "✓ 6 départements couverts",
          ].map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(0.72rem, 1.2vw, 0.8rem)",
                fontWeight: 600,
                color: "rgba(255,255,255,0.85)",
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
