// ============================================================
// "use client" requis pour les hover handlers
"use client";

// ContactCTA — section de conversion finale
// Fond bleu nuit + formulaire mailto simplifié + téléphone
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "var(--color-navy-deeper)",
        padding: "clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          {/* Texte gauche */}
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
              Contact
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.12,
                marginBottom: "1.25rem",
              }}
            >
              {prospect.cta.headline}
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.65,
                marginBottom: "2rem",
              }}
            >
              {prospect.cta.subline}
            </p>

            {/* Coordonnées */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <a
                href={`tel:${prospect.phoneRaw}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  color: "#ffffff",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "#ffffff")
                }
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(245,158,11,0.15)",
                    border: "1px solid rgba(245,158,11,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-amber)",
                    flexShrink: 0,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                {prospect.phone}
              </a>

              <a
                href={`tel:${prospect.mobileRaw}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  color: "rgba(255,255,255,0.75)",
                  fontFamily: "var(--font-display)",
                  fontSize: "1rem",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)")
                }
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.5)",
                    flexShrink: 0,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                {prospect.mobile}
              </a>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  color: "rgba(255,255,255,0.55)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.4)",
                    flexShrink: 0,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                {prospect.address}, {prospect.city}
              </div>
            </div>
          </div>

          {/* Carte / formulaire CTA */}
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "8px",
              padding: "2.5rem 2rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "0.5rem",
              }}
            >
              Demandez votre diagnostic gratuit
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.55)",
                marginBottom: "2rem",
                lineHeight: 1.6,
              }}
            >
              Notre équipe vous répond sous 24h et se déplace pour évaluer
              votre situation — sans engagement.
            </p>

            {/* Faux formulaire → mailto */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { id: "name", label: "Nom / Société", placeholder: "Ex : Dupont Philippe" },
                { id: "tel", label: "Téléphone", placeholder: "Ex : 06 XX XX XX XX" },
                { id: "projet", label: "Type de projet", placeholder: "Ex : Résine terrasse, humidité cave…" },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.70)",
                      letterSpacing: "0.04em",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="text"
                    placeholder={field.placeholder}
                    style={{
                      width: "100%",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      color: "#ffffff",
                      backgroundColor: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "4px",
                      padding: "0.7rem 1rem",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) =>
                      ((e.currentTarget as HTMLInputElement).style.borderColor = "var(--color-amber)")
                    }
                    onBlur={(e) =>
                      ((e.currentTarget as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.15)")
                    }
                  />
                </div>
              ))}

              <a
                href={`mailto:${prospect.email}?subject=${encodeURIComponent(prospect.cta.mailSubject)}`}
                style={{
                  display: "block",
                  textAlign: "center",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#ffffff",
                  backgroundColor: "var(--color-amber)",
                  padding: "0.9rem",
                  borderRadius: "4px",
                  marginTop: "0.5rem",
                  letterSpacing: "0.02em",
                  transition: "background-color 0.2s, transform 0.15s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.backgroundColor = "var(--color-amber-dark)";
                  el.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.backgroundColor = "var(--color-amber)";
                  el.style.transform = "translateY(0)";
                }}
              >
                {prospect.cta.buttonText}
              </a>

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.72rem",
                  color: "rgba(255,255,255,0.35)",
                  textAlign: "center",
                  lineHeight: 1.5,
                }}
              >
                Pas de spam. Diagnostic 100% gratuit, sans engagement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
