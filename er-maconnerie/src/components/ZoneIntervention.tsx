// ============================================================
// ZoneIntervention — communes et rayon d'intervention
// Layout asymétrique : bloc texte gauche + grille communes droite
// Fond vert foncé pour la différenciation visuelle
// ============================================================

import { MapPin } from "lucide-react";
import { prospect, type Commune } from "@/lib/prospect-config";

function CommuneBadge({ commune }: { commune: Commune }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.6rem 1rem",
        backgroundColor: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "3px",
      }}
    >
      <MapPin
        size={13}
        color="var(--color-gold)"
        strokeWidth={2}
        style={{ flexShrink: 0 }}
      />
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(0.82rem, 1.3vw, 0.9rem)",
          color: "rgba(255,255,255,0.88)",
          fontWeight: 400,
        }}
      >
        {commune.nom}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.72rem",
          color: "rgba(212,162,76,0.75)",
          marginLeft: "auto",
          paddingLeft: "0.5rem",
          fontWeight: 600,
        }}
      >
        {commune.dept}
      </span>
    </div>
  );
}

export default function ZoneIntervention() {
  return (
    <section
      id="zone"
      style={{
        backgroundColor: "var(--color-forest)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "clamp(2.5rem, 5vw, 5rem)",
          alignItems: "start",
        }}
      >
        {/* ── Colonne gauche : texte ──────────────────────────── */}
        <div>
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(0.7rem, 1.2vw, 0.8rem)",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "0.75rem",
            }}
          >
            Zone d&apos;intervention
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.7rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Isère & Savoie
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
              marginBottom: "1.25rem",
            }}
          >
            {prospect.zoneIntro}
          </p>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.88rem, 1.4vw, 0.95rem)",
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.65,
            }}
          >
            Basés au Pont-de-Beauvoisin, à la frontière entre l'Isère et la
            Savoie, nous maîtrisons les contraintes spécifiques du territoire :
            sols, topographie, réglementations locales.
          </p>

          {/* Ligne séparatrice */}
          <div
            style={{
              width: "48px",
              height: "3px",
              backgroundColor: "var(--color-gold)",
              marginTop: "2rem",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* ── Colonne droite : grille des communes ──────────────── */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(0.82rem, 1.3vw, 0.9rem)",
              fontWeight: 600,
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "1.25rem",
            }}
          >
            Communes desservies
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "0.625rem",
            }}
          >
            {prospect.communes.map((commune, i) => (
              <CommuneBadge key={i} commune={commune} />
            ))}
          </div>

          {/* Message ouverture */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.82rem, 1.3vw, 0.88rem)",
              color: "rgba(255,255,255,0.45)",
              marginTop: "1.25rem",
              fontStyle: "italic",
            }}
          >
            Vous êtes dans un autre secteur ? Contactez-nous, nous étudions
            chaque demande.
          </p>
        </div>
      </div>
    </section>
  );
}
