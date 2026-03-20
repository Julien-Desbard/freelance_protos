// ============================================================
// ZoneIntervention — 6 départements couverts + villes SEO
// Fond light-alt, grille de cartes départements
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function ZoneIntervention() {
  return (
    <section
      style={{
        backgroundColor: "var(--color-light-alt)",
        padding: "clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Layout 2 colonnes : texte + grille */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          {/* Colonne texte */}
          <div>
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
              Zone d'intervention
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 700,
                color: "var(--color-navy)",
                lineHeight: 1.15,
                marginBottom: "1.25rem",
              }}
            >
              6 départements couverts
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.9rem, 1.6vw, 1rem)",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "2rem",
              }}
            >
              Basés à Charancieu (Nord-Isère), entre Bourgoin-Jallieu, Chambéry
              et Grenoble, nous intervenons dans toute la région
              Auvergne-Rhône-Alpes pour les particuliers, les industriels et les
              administrations.
            </p>

            {/* Villes SEO */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "var(--color-navy)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                Villes principales
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {["Grenoble", "Voiron", "Bourgoin-Jallieu", "Chambéry", "Lyon", "Annecy", "Valence"].map(
                  (city) => (
                    <span
                      key={city}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        color: "var(--color-navy)",
                        backgroundColor: "#ffffff",
                        border: "1px solid var(--color-border)",
                        padding: "0.3rem 0.75rem",
                        borderRadius: "3px",
                      }}
                    >
                      {city}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Grille 6 départements */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.85rem",
            }}
          >
            {prospect.zones.map((zone) => (
              <div
                key={zone.dept}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--color-border)",
                  borderRadius: "5px",
                  padding: "1.1rem 1.25rem",
                }}
              >
                {/* Numéro département */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: "#ffffff",
                      backgroundColor: "var(--color-navy)",
                      padding: "0.15rem 0.45rem",
                      borderRadius: "2px",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {zone.dept}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      color: "var(--color-navy)",
                    }}
                  >
                    {zone.name}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.75rem",
                    color: "var(--color-text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  {zone.cities.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
