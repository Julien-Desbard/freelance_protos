// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Footer — adresse, téléphone, signature prototype
// Fond très sombre (#111810)
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-dark)",
        padding: "clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "2rem",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {/* ── Bloc entreprise ────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {/* Nom avec trait doré */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div
              style={{
                width: "3px",
                height: "22px",
                backgroundColor: "var(--color-gold)",
                borderRadius: "2px",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "0.02em",
              }}
            >
              {prospect.name}
            </span>
          </div>

          {/* Adresse */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.82rem, 1.3vw, 0.875rem)",
              color: "rgba(255,255,255,0.50)",
              lineHeight: 1.6,
            }}
          >
            {prospect.address}
            <br />
            {prospect.city}
          </p>

          {/* Téléphone cliquable */}
          <a
            href={`tel:${prospect.phoneRaw}`}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.82rem, 1.3vw, 0.875rem)",
              color: "rgba(212,162,76,0.80)",
              fontWeight: 600,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "var(--color-gold)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(212,162,76,0.80)")
            }
          >
            {prospect.phone}
          </a>
        </div>

        {/* ── Signature prototype ────────────────────────────── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem",
            alignItems: "flex-end",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.72rem, 1.1vw, 0.78rem)",
              color: "rgba(255,255,255,0.30)",
              lineHeight: 1.5,
              textAlign: "right",
            }}
          >
            {prospect.footer.credit}
          </p>
          <a
            href={`mailto:${prospect.footer.creditEmail}`}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.72rem, 1.1vw, 0.78rem)",
              color: "rgba(255,255,255,0.25)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.55)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.25)")
            }
          >
            {prospect.footer.creditEmail} • {prospect.footer.creditPhone}
          </a>
        </div>
      </div>

      {/* Ligne de copyright */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          marginTop: "2rem",
          paddingTop: "1.25rem",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.18)",
            textAlign: "center",
            letterSpacing: "0.04em",
          }}
        >
          Prototype de démonstration — site non officiel
        </p>
      </div>
    </footer>
  );
}
