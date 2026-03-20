// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Footer — signature du prototype
// Fond sombre, texte discret centré
// Mention prototype Julien Desbard
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-dark)",
        padding: "2rem clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          textAlign: "center",
        }}
      >
        {/* Nom du prospect */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "rgba(255,255,255,0.30)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {prospect.name} — {prospect.title}
        </p>

        {/* Séparateur */}
        <div
          style={{
            width: "24px",
            height: "1px",
            backgroundColor: "rgba(255,255,255,0.12)",
            margin: "0.25rem 0",
          }}
        />

        {/* Signature prototype */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            color: "rgba(255,255,255,0.25)",
            lineHeight: 1.6,
          }}
        >
          {prospect.footer.credit}
        </p>

        {/* Coordonnées Julien */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            color: "rgba(255,255,255,0.20)",
          }}
        >
          <a
            href={`mailto:${prospect.footer.creditEmail}`}
            style={{
              color: "inherit",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.50)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.20)")
            }
          >
            {prospect.footer.creditEmail}
          </a>
          {" • "}
          <a
            href={`tel:${prospect.footer.creditPhone.replace(/\s/g, "")}`}
            style={{
              color: "inherit",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.50)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.20)")
            }
          >
            {prospect.footer.creditPhone}
          </a>
        </p>
      </div>
    </footer>
  );
}
