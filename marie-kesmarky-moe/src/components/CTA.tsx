// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// CTA — section de contact "Parlons de votre projet"
// Fond --color-slate (bleu ardoise), texte blanc
// Boutons : mailto avec sujet pré-rempli + tel
// ============================================================

import { Mail, Phone } from "lucide-react";
import { prospect } from "@/lib/prospect-config";

export default function CTA() {
  /* Construction du lien mailto avec sujet pré-rempli */
  const mailtoHref = `mailto:${prospect.email}?subject=${encodeURIComponent(
    prospect.cta.mailSubject
  )}`;

  return (
    <section
      id="contact"
      style={{
        backgroundColor: "var(--color-slate)",
        padding: "clamp(4.5rem, 9vw, 8rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      {/* Barre accent copper en haut */}
      <div
        style={{
          width: "48px",
          height: "4px",
          backgroundColor: "var(--color-copper)",
          margin: "0 auto clamp(2rem, 4vw, 3rem)",
        }}
      />

      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Titre */}
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
            fontWeight: 800,
            color: "#ffffff",
            marginBottom: "1.25rem",
            lineHeight: 1.1,
          }}
        >
          {prospect.cta.headline}
        </h2>

        {/* Sous-texte */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)",
            color: "rgba(255,255,255,0.70)",
            lineHeight: 1.7,
            marginBottom: "2.75rem",
            maxWidth: "520px",
            margin: "0 auto 2.75rem",
          }}
        >
          {prospect.cta.subline}
        </p>

        {/* Boutons côte à côte */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          {/* Bouton email */}
          <a
            href={mailtoHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.625rem",
              backgroundColor: "var(--color-copper)",
              color: "#ffffff",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "0.9rem 2rem",
              borderRadius: "3px",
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
            <Mail size={18} strokeWidth={2} />
            Envoyer un email
          </a>

          {/* Bouton téléphone */}
          <a
            href={`tel:${prospect.phone.replace(/\s/g, "")}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.625rem",
              backgroundColor: "transparent",
              color: "#ffffff",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              padding: "0.9rem 2rem",
              borderRadius: "3px",
              border: "1.5px solid rgba(255,255,255,0.35)",
              transition: "border-color 0.2s ease, background-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(255,255,255,0.7)";
              el.style.backgroundColor = "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(255,255,255,0.35)";
              el.style.backgroundColor = "transparent";
            }}
          >
            <Phone size={18} strokeWidth={2} />
            {prospect.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
