// ============================================================
// Positionnement — proposition de valeur de Marie
// Fond --color-bg, border-left copper, citation H2 bold
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function Positionnement() {
  return (
    <section
      style={{
        backgroundColor: "var(--color-bg)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "clamp(2rem, 5vw, 5rem)",
          alignItems: "center",
        }}
      >
        {/* ── Colonne gauche : eyebrow + citation ───────────── */}
        <div>
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-copper)",
              marginBottom: "1.25rem",
            }}
          >
            Positionnement
          </p>

          {/* Citation principale avec bordure copper */}
          <div
            style={{
              borderLeft: "4px solid var(--color-copper)",
              paddingLeft: "1.5rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                color: "var(--color-dark)",
                lineHeight: 1.2,
              }}
            >
              {prospect.positionnement.headline}
            </h2>
          </div>
        </div>

        {/* ── Colonne droite : corps du texte ───────────────── */}
        <div>
          {/* Ligne décorative copper courte */}
          <div
            style={{
              width: "40px",
              height: "3px",
              backgroundColor: "var(--color-copper)",
              marginBottom: "1.5rem",
            }}
          />

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.6vw, 1.125rem)",
              color: "var(--color-dark)",
              lineHeight: 1.8,
              maxWidth: "520px",
            }}
          >
            {prospect.positionnement.body}
          </p>

          {/* Ligne de zone d'intervention */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.875rem",
              color: "var(--color-muted)",
              marginTop: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "var(--color-copper)",
                flexShrink: 0,
              }}
            />
            {prospect.zone}
          </p>
        </div>
      </div>
    </section>
  );
}
