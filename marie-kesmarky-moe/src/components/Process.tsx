// ============================================================
// Process — 4 étapes du pilotage de chantier
// Section texturée : image béton/pierre en background + overlay slate
// Numéros copper, texte blanc, flèches entre les étapes (desktop)
// ============================================================

import Image from "next/image";
import { prospect, type ProcessStep } from "@/lib/prospect-config";

/* Composant d'une étape individuelle */
function Etape({ step, isLast }: { step: ProcessStep; isLast: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "1rem",
        flex: 1,
      }}
    >
      {/* Contenu de l'étape */}
      <div style={{ flex: 1 }}>
        {/* Numéro */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            fontWeight: 800,
            color: "var(--color-copper)",
            lineHeight: 1,
            marginBottom: "0.75rem",
            opacity: 0.9,
          }}
        >
          {step.step}
        </p>

        {/* Titre étape */}
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: "0.625rem",
            lineHeight: 1.2,
          }}
        >
          {step.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            color: "rgba(255,255,255,0.72)",
            lineHeight: 1.65,
          }}
        >
          {step.desc}
        </p>
      </div>

      {/* Flèche entre les étapes (masquée sur la dernière) */}
      {!isLast && (
        <div
          className="hidden lg:flex"
          style={{
            alignItems: "center",
            paddingTop: "2.5rem",
            color: "var(--color-copper)",
            opacity: 0.6,
            fontSize: "1.25rem",
            flexShrink: 0,
          }}
        >
          →
        </div>
      )}
    </div>
  );
}

export default function Process() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      {/* ── Image texturée en arrière-plan ─────────────────── */}
      <Image
        src={prospect.textureBg}
        alt="Texture béton et maçonnerie"
        fill
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />

      {/* ── Overlay slate dense pour lisibilité ────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(28, 43, 58, 0.88)",
        }}
      />

      {/* ── Contenu relatif au-dessus de l'overlay ─────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* En-tête */}
        <div style={{ marginBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-copper)",
              marginBottom: "0.75rem",
            }}
          >
            Comment ça se passe
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            De bout en bout, sans intermédiaire
          </h2>
        </div>

        {/* Grille des étapes */}
        <div
          className="flex flex-col lg:flex-row"
          style={{ gap: "clamp(2rem, 4vw, 2.5rem)" }}
        >
          {prospect.process.map((step, i) => (
            <Etape
              key={step.step}
              step={step}
              isLast={i === prospect.process.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
