// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// CTA — section contact finale
// Fond vert foncé (#1E3A2F), texte clair
// Titre + sous-titre + 2 boutons (mailto + tel:)
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function CTA() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "var(--color-forest-dark)",
        padding: "clamp(4.5rem, 9vw, 8rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "780px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Ornement doré */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "2px",
              backgroundColor: "rgba(212,162,76,0.5)",
            }}
          />
          <div
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: "var(--color-gold)",
              borderRadius: "50%",
            }}
          />
          <div
            style={{
              width: "40px",
              height: "2px",
              backgroundColor: "rgba(212,162,76,0.5)",
            }}
          />
        </div>

        {/* Titre */}
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.1,
            marginBottom: "1.25rem",
          }}
        >
          {prospect.cta.headline}
        </h2>

        {/* Sous-titre */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
            color: "rgba(255,255,255,0.72)",
            lineHeight: 1.65,
            marginBottom: "2.75rem",
          }}
        >
          {prospect.cta.subline}
        </p>

        {/* Boutons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Bouton devis — mailto */}
          <a
            href={`mailto:${prospect.email}?subject=${prospect.cta.mailSubject}`}
            style={{
              display: "inline-block",
              backgroundColor: "var(--color-gold)",
              color: "#ffffff",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "1rem 2.5rem",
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

          {/* Bouton téléphone — tel: */}
          <a
            href={`tel:${prospect.phoneRaw}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              border: "1.5px solid rgba(255,255,255,0.30)",
              color: "rgba(255,255,255,0.88)",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "0.95rem 2rem",
              borderRadius: "2px",
              letterSpacing: "0.02em",
              transition: "border-color 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "var(--color-gold)";
              el.style.color = "var(--color-gold)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(255,255,255,0.30)";
              el.style.color = "rgba(255,255,255,0.88)";
            }}
          >
            {/* Icône téléphone SVG inline */}
            <svg
              width="16"
              height="16"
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
    </section>
  );
}
