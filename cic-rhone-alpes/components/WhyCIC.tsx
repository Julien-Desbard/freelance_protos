// ============================================================
// WhyCIC — 4 blocs de réassurance en bento grid
// Fond bleu nuit avec chiffres clés en ambre
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function WhyCIC() {
  return (
    <section
      id="pourquoi"
      style={{
        backgroundColor: "var(--color-navy)",
        padding: "clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* En-tête */}
        <div style={{ marginBottom: "3.5rem" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--color-amber)",
              marginBottom: "0.75rem",
            }}
          >
            Pourquoi CIC Rhône-Alpes
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.15,
              maxWidth: "540px",
            }}
          >
            Le sérieux, la qualité, la disponibilité — depuis 25 ans
          </h2>
        </div>

        {/* Grille 4 blocs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {prospect.whyCIC.map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "6px",
                padding: "2rem 1.75rem",
              }}
            >
              {/* Chiffre clé */}
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "0.2rem",
                  marginBottom: "0.5rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                    fontWeight: 700,
                    color: "var(--color-amber)",
                    lineHeight: 1,
                  }}
                >
                  {item.number}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.2rem, 2vw, 1.5rem)",
                    fontWeight: 600,
                    color: "var(--color-amber)",
                    lineHeight: 1,
                  }}
                >
                  {item.unit}
                </span>
              </div>

              {/* Label */}
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  marginBottom: "0.85rem",
                  lineHeight: 1.3,
                }}
              >
                {item.label}
              </p>

              {/* Description */}
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.58)",
                  lineHeight: 1.65,
                }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Citation de l'entreprise */}
        <div
          style={{
            marginTop: "3rem",
            borderTop: "1px solid rgba(255,255,255,0.10)",
            paddingTop: "2.5rem",
            display: "flex",
            alignItems: "flex-start",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="var(--color-amber)"
            style={{ flexShrink: 0, opacity: 0.7 }}
          >
            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
          </svg>
          <blockquote
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.65,
              maxWidth: "680px",
            }}
          >
            Le sérieux, la qualité, la disponibilité, le service sont les maîtres-mots
            de notre quotidien. Présents sous la même enseigne depuis 1999, notre
            démarche qualitative assure la satisfaction totale de notre clientèle.
            <cite
              style={{
                display: "block",
                fontStyle: "normal",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.85rem",
                color: "var(--color-amber)",
                marginTop: "1rem",
              }}
            >
              — M. Bloyon, fondateur de CIC Rhône-Alpes
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
