// ============================================================
// "use client" requis pour les hover handlers sur les liens
"use client";

// Footer — coordonnées + certifications + signature Julien
// ============================================================

import { prospect } from "@/lib/prospect-config";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#pourquoi", label: "Notre engagement" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-dark)",
        padding: "3rem clamp(1.5rem, 5vw, 2.5rem) 1.5rem",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Grille principale */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2.5rem",
            marginBottom: "3rem",
          }}
        >
          {/* Colonne 1 — Identité */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.1rem",
                color: "#ffffff",
                marginBottom: "0.2rem",
              }}
            >
              <span style={{ color: "var(--color-amber)" }}>CIC</span> Rhône-Alpes
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "1.25rem",
              }}
            >
              Depuis 1999
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.65,
              }}
            >
              {prospect.address}
              <br />
              {prospect.city}
            </p>
          </div>

          {/* Colonne 2 — Navigation */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "1rem",
              }}
            >
              Navigation
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.58)",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.58)")
                  }
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Colonne 3 — Contact */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "1rem",
              }}
            >
              Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <a
                href={`tel:${prospect.phoneRaw}`}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.58)",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.58)")
                }
              >
                {prospect.phone}
              </a>
              <a
                href={`tel:${prospect.mobileRaw}`}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.58)",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.58)")
                }
              >
                {prospect.mobile}
              </a>
            </div>
          </div>

          {/* Colonne 4 — Certifications */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "1rem",
              }}
            >
              Certifications
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {prospect.certifications.map((cert) => (
                <div key={cert.label} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: "var(--color-amber)",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.82rem",
                      color: "rgba(255,255,255,0.58)",
                    }}
                  >
                    {cert.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            © {new Date().getFullYear()} CIC Rhône-Alpes — Tous droits réservés
          </p>

          {/* Signature Julien */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.22)",
              fontStyle: "italic",
            }}
          >
            Prototype réalisé par{" "}
            <a
              href="mailto:julien.desbard@gmail.com"
              style={{
                color: "rgba(255,255,255,0.35)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-amber)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)")
              }
            >
              Julien Desbard
            </a>{" "}
            — Développeur Web Freelance · 06 69 12 08 85
          </p>
        </div>
      </div>
    </footer>
  );
}
