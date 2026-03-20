// ============================================================
// Zone d'intervention — carte SVG stylisée + liste communes
// Fond sable clair pour alterner avec les sections adjacentes
// Pas d'interactivité, pas de dépendance externe
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function ZoneIntervention() {
  return (
    <section
      id="zone"
      style={{
        backgroundColor: "var(--color-sable)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* ── En-tête de section ─────────────────────────── */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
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
            Où nous intervenons
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              color: "var(--color-foret)",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            Zone d&apos;intervention
          </h2>

          {/* Texte descriptif */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "var(--color-text-light)",
              fontWeight: 300,
              lineHeight: 1.7,
              maxWidth: "640px",
              margin: "0 auto",
            }}
          >
            Basée à Vérel-de-Montbel, VertiKALE intervient dans tout
            l&apos;Avant-Pays savoyard et jusqu&apos;à 30 minutes autour de
            Chambéry.
          </p>
        </div>

        {/* ── SVG carte stylisée + communes ──────────────── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2.5rem",
          }}
        >
          {/* Carte SVG minimaliste */}
          <div
            style={{
              width: "100%",
              maxWidth: "560px",
              backgroundColor: "#EDF3E8",
              borderRadius: "8px",
              padding: "2rem",
              border: "1px solid var(--color-sable-dark)",
            }}
          >
            <svg
              viewBox="0 0 400 320"
              width="100%"
              style={{ display: "block" }}
              aria-label="Carte de la zone d'intervention VertiKALE"
            >
              {/* ── Fond de carte ── */}
              <rect width="400" height="320" fill="#EDF3E8" rx="4" />

              {/* ── Contour région simplifié (forme stylisée Savoie) ── */}
              {/* Forme libre inspirée de la géographie de l'Avant-Pays savoyard */}
              <path
                d="M 60 80 C 80 50, 130 40, 180 55 C 220 65, 260 55, 310 75
                   C 340 88, 355 110, 350 140 C 345 170, 330 195, 310 215
                   C 285 240, 250 255, 210 260 C 175 265, 140 255, 110 240
                   C 80 225, 55 200, 48 170 C 40 140, 45 105, 60 80 Z"
                fill="#D8EDD0"
                stroke="#B5D4A8"
                strokeWidth="1.5"
              />

              {/* ── Cercle périmètre 30 min autour de Chambéry ── */}
              {/* Centre : environ (240, 145) sur notre SVG = Chambéry */}
              <circle
                cx="240"
                cy="145"
                r="95"
                fill="rgba(92,158,49,0.08)"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />

              {/* ── Légende périmètre ── */}
              <text
                x="310"
                y="82"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-accent)"
                textAnchor="middle"
                fontWeight="600"
              >
                30 min
              </text>
              <text
                x="310"
                y="93"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-accent)"
                textAnchor="middle"
              >
                autour
              </text>

              {/* ── Points des villes clés ── */}

              {/* Chambéry — ville centrale */}
              <circle cx="240" cy="145" r="6" fill="var(--color-foret)" />
              <text
                x="240"
                y="132"
                fontFamily="sans-serif"
                fontSize="11"
                fill="var(--color-foret)"
                textAnchor="middle"
                fontWeight="700"
              >
                Chambéry
              </text>

              {/* Vérel-de-Montbel — base VertiKALE */}
              <circle cx="148" cy="168" r="7" fill="var(--color-accent)" />
              <circle
                cx="148"
                cy="168"
                r="11"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                opacity="0.5"
              />
              <text
                x="148"
                y="188"
                fontFamily="sans-serif"
                fontSize="9.5"
                fill="var(--color-foret)"
                textAnchor="middle"
                fontWeight="700"
              >
                Vérel-de-Montbel
              </text>
              {/* Label "Base" */}
              <rect
                x="116"
                y="155"
                width="64"
                height="11"
                rx="2"
                fill="var(--color-accent)"
                opacity="0"
              />

              {/* Yenne */}
              <circle cx="115" cy="148" r="4" fill="var(--color-foret)" opacity="0.7" />
              <text
                x="90"
                y="144"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-text)"
                textAnchor="middle"
              >
                Yenne
              </text>

              {/* Belley */}
              <circle cx="142" cy="220" r="4" fill="var(--color-foret)" opacity="0.7" />
              <text
                x="142"
                y="235"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-text)"
                textAnchor="middle"
              >
                Belley
              </text>

              {/* Saint-Genix */}
              <circle cx="175" cy="200" r="4" fill="var(--color-foret)" opacity="0.7" />
              <text
                x="175"
                y="215"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-text)"
                textAnchor="middle"
              >
                St-Genix
              </text>

              {/* Aix-les-Bains */}
              <circle cx="278" cy="118" r="4" fill="var(--color-foret)" opacity="0.7" />
              <text
                x="285"
                y="112"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-text)"
                textAnchor="start"
              >
                Aix-les-Bains
              </text>

              {/* Rumilly */}
              <circle cx="295" cy="88" r="4" fill="var(--color-foret)" opacity="0.7" />
              <text
                x="302"
                y="84"
                fontFamily="sans-serif"
                fontSize="9"
                fill="var(--color-text)"
                textAnchor="start"
              >
                Rumilly
              </text>

              {/* ── Légende ── */}
              <g transform="translate(18, 275)">
                {/* Point accent = base */}
                <circle cx="6" cy="6" r="5" fill="var(--color-accent)" />
                <text
                  x="16"
                  y="10"
                  fontFamily="sans-serif"
                  fontSize="9"
                  fill="var(--color-text-light)"
                >
                  Base VertiKALE
                </text>

                {/* Point foret = ville */}
                <circle cx="110" cy="6" r="4" fill="var(--color-foret)" opacity="0.7" />
                <text
                  x="120"
                  y="10"
                  fontFamily="sans-serif"
                  fontSize="9"
                  fill="var(--color-text-light)"
                >
                  Villes couvertes
                </text>

                {/* Tiret = périmètre */}
                <line
                  x1="205"
                  y1="6"
                  x2="225"
                  y2="6"
                  stroke="var(--color-accent)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x="230"
                  y="10"
                  fontFamily="sans-serif"
                  fontSize="9"
                  fill="var(--color-text-light)"
                >
                  Zone 30 min
                </text>
              </g>
            </svg>
          </div>

          {/* ── Liste des communes (pills/tags) ─────────── */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.6rem",
              justifyContent: "center",
              maxWidth: "640px",
            }}
          >
            {prospect.zoneCommunes.map((commune, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.8rem, 1.3vw, 0.88rem)",
                  fontWeight: 400,
                  color: "var(--color-foret)",
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--color-sable-dark)",
                  borderRadius: "100px",
                  padding: "0.35rem 1rem",
                  letterSpacing: "0.02em",
                }}
              >
                {commune}
              </span>
            ))}
            {/* Pill "et alentours" */}
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.8rem, 1.3vw, 0.88rem)",
                fontWeight: 400,
                color: "var(--color-accent)",
                backgroundColor: "rgba(92,158,49,0.08)",
                border: "1px solid rgba(92,158,49,0.25)",
                borderRadius: "100px",
                padding: "0.35rem 1rem",
                letterSpacing: "0.02em",
              }}
            >
              et alentours…
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
