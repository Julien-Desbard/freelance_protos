// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Footer — coordonnées VertiKALE + signature prototype Julien
// Fond dark (continuation de la section Contact)
// ============================================================

import { prospect } from "@/lib/prospect-config";

export default function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "#0F1A10",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "2rem clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Nom de l'entreprise + copyright */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.82rem",
            fontWeight: 400,
            color: "rgba(255,255,255,0.35)",
          }}
        >
          © {annee} {prospect.name} · {prospect.address}
        </p>

        {/* Signature prototype — discrète mais présente */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            fontWeight: 300,
            color: "rgba(255,255,255,0.22)",
            textAlign: "right",
          }}
        >
          {prospect.footer.credit} ·{" "}
          <a
            href={`mailto:${prospect.footer.creditEmail}`}
            style={{
              color: "rgba(255,255,255,0.30)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "var(--color-accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,255,255,0.30)")
            }
          >
            {prospect.footer.creditEmail}
          </a>{" "}
          · {prospect.footer.creditPhone}
        </p>
      </div>
    </footer>
  );
}
