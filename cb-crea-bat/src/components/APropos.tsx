// ============================================================
// À propos — histoire de CB Crea-Bat, 3e génération
// Layout split : texte à gauche (60%), image à droite (40%)
// Fond sable-dark pour alterner avec la section Réalisations
// ============================================================

import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

export default function APropos() {
  return (
    <section
      id="a-propos"
      style={{
        backgroundColor: "var(--color-sable-dark)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          /* Layout asymétrique : 60/40 sur desktop, 1 colonne sur mobile */
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(2.5rem, 6vw, 5rem)",
          alignItems: "center",
        }}
      >
        {/* ── Colonne texte (gauche) ────────────────────── */}
        <div>
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.7rem, 1.2vw, 0.8rem)",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "0.75rem",
            }}
          >
            À propos
          </p>

          {/* H2 — repris du brief */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              color: "var(--color-terre)",
              lineHeight: 1.15,
              marginBottom: "1.75rem",
            }}
          >
            {prospect.apropos.titre}
          </h2>

          {/* Texte narratif — histoire de la 3e génération */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "var(--color-text)",
              fontWeight: 300,
              lineHeight: 1.8,
              marginBottom: "2rem",
            }}
          >
            {prospect.apropos.texte}
          </p>

          {/* ── Trois points forts en ligne ────────────── */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            {/* Point fort 1 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  color: "var(--color-terre)",
                  lineHeight: 1,
                }}
              >
                2020
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 400,
                  color: "var(--color-text-light)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Fondation
              </span>
            </div>

            {/* Séparateur vertical */}
            <div
              style={{
                width: "1px",
                backgroundColor: "var(--color-pierre)",
                opacity: 0.25,
                alignSelf: "stretch",
              }}
            />

            {/* Point fort 2 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  color: "var(--color-terre)",
                  lineHeight: 1,
                }}
              >
                3<sup style={{ fontSize: "0.9rem" }}>e</sup>
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 400,
                  color: "var(--color-text-light)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Génération
              </span>
            </div>

            {/* Séparateur vertical */}
            <div
              style={{
                width: "1px",
                backgroundColor: "var(--color-pierre)",
                opacity: 0.25,
                alignSelf: "stretch",
              }}
            />

            {/* Point fort 3 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  color: "var(--color-terre)",
                  lineHeight: 1,
                }}
              >
                Savoie
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 400,
                  color: "var(--color-text-light)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Zone d&apos;intervention
              </span>
            </div>
          </div>
        </div>

        {/* ── Colonne image (droite) ────────────────────── */}
        <div
          style={{
            position: "relative",
            borderRadius: "4px",
            overflow: "hidden",
            aspectRatio: "4 / 5",
            backgroundColor: "var(--color-sable)",
          }}
        >
          <Image
            src={prospect.apropos.image}
            alt={prospect.apropos.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 40%",
            }}
          />

          {/* Barre accent en bas de l'image */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "4px",
              backgroundColor: "var(--color-terre)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
