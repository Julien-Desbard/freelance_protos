// ============================================================
// Testimonials — 3 avis clients avec étoiles
// 1 avis réel (livre d'or 2019) + 2 fictifs labelisés prototype
// ============================================================

import { prospect } from "@/lib/prospect-config";

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "2px", marginBottom: "0.75rem" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < count ? "var(--color-amber)" : "none"}
          stroke="var(--color-amber)"
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      style={{
        backgroundColor: "var(--color-light)",
        padding: "clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* En-tête */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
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
            Avis clients
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              color: "var(--color-navy)",
              lineHeight: 1.15,
            }}
          >
            Ce que disent nos clients
          </h2>
        </div>

        {/* Grille 3 avis */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {prospect.testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid var(--color-border)",
                borderRadius: "6px",
                padding: "2rem 1.75rem",
                position: "relative",
              }}
            >
              {/* Guillemet décoratif */}
              <span
                style={{
                  position: "absolute",
                  top: "1.25rem",
                  right: "1.5rem",
                  fontFamily: "Georgia, serif",
                  fontSize: "4rem",
                  lineHeight: 1,
                  color: "var(--color-light-alt)",
                  userSelect: "none",
                }}
                aria-hidden="true"
              >
                "
              </span>

              <Stars count={t.stars} />

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                  color: "var(--color-text)",
                  lineHeight: 1.7,
                  marginBottom: "1.5rem",
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>

              {/* Auteur */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: "1px solid var(--color-border)",
                  paddingTop: "1rem",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      color: "var(--color-navy)",
                      lineHeight: 1.2,
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.78rem",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {t.role} · {t.location}
                  </p>
                </div>
                {!t.real && (
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.65rem",
                      color: "var(--color-text-muted)",
                      fontStyle: "italic",
                      opacity: 0.7,
                    }}
                  >
                    (prototype)
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
