// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Réalisations — grille 2×2 de projets CB Crea-Bat
// Hover : overlay sombre + légende visible
// Images : public/cb-crea/* ou fallback Unsplash (voir prospect-config)
// ============================================================

import Image from "next/image";
import { prospect, type Realisation } from "@/lib/prospect-config";

/* Carte de réalisation individuelle avec overlay au hover */
function RealisationCard({ item }: { item: Realisation }) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "4px",
        backgroundColor: "var(--color-sable-dark)",
        aspectRatio: "4 / 3",
        cursor: "default",
      }}
      // Au hover : scale légère sur l'image via la classe CSS gérée ci-dessous
      onMouseEnter={(e) => {
        const img = e.currentTarget.querySelector("img") as HTMLImageElement | null;
        if (img) img.style.transform = "scale(1.05)";
        const overlay = e.currentTarget.querySelector(
          "[data-overlay]"
        ) as HTMLDivElement | null;
        if (overlay) overlay.style.opacity = "1";
      }}
      onMouseLeave={(e) => {
        const img = e.currentTarget.querySelector("img") as HTMLImageElement | null;
        if (img) img.style.transform = "scale(1)";
        const overlay = e.currentTarget.querySelector(
          "[data-overlay]"
        ) as HTMLDivElement | null;
        if (overlay) overlay.style.opacity = "0";
      }}
    >
      {/* Photo du projet */}
      <Image
        src={item.image}
        alt={`${item.title} — ${item.lieu}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          transition: "transform 0.45s ease",
        }}
      />

      {/* Légende permanente en bas de l'image */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background:
            "linear-gradient(to top, rgba(26,43,31,0.90) 0%, rgba(26,43,31,0) 100%)",
          padding: "2rem 1.5rem 1.25rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.2,
            marginBottom: "0.3rem",
          }}
        >
          {item.title}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.75rem, 1.2vw, 0.82rem)",
            color: "var(--color-accent)",
            fontWeight: 400,
            letterSpacing: "0.04em",
          }}
        >
          {item.lieu} · Savoie
        </p>
      </div>

      {/* Overlay hover : bordure accent */}
      <div
        data-overlay
        style={{
          position: "absolute",
          inset: 0,
          border: "3px solid var(--color-accent)",
          borderRadius: "4px",
          opacity: 0,
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export default function Realisations() {
  return (
    <section
      id="realisations"
      style={{
        backgroundColor: "var(--color-sable)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* ── En-tête ────────────────────────────────────── */}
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
            Nos réalisations
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              color: "var(--color-terre)",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            Quelques projets réalisés en Savoie
          </h2>

          {/* Texte intro court */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "var(--color-text-light)",
              fontWeight: 300,
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            Chaque chantier témoigne du soin apporté au travail — de la première
            pelle de terre à la finition.
          </p>
        </div>

        {/* ── Grille 2×2 ─────────────────────────────────── */}
        {/* Sur mobile : 1 colonne. Sur tablette+ : 2 colonnes */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {prospect.realisations.map((item, i) => (
            <RealisationCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
