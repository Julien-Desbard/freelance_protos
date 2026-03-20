// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Realisations — grille de 6 photos de chantiers
// 3 colonnes desktop / 2 tablette / 1 mobile
// Images Unsplash — le client remplacera par ses vrais chantiers
// ============================================================

import Image from "next/image";
import { prospect, type Realisation } from "@/lib/prospect-config";

// Carte de réalisation individuelle
function RealisationCard({ item }: { item: Realisation }) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "3px",
        backgroundColor: "#E0D8CC",
        aspectRatio: "4 / 3",
      }}
    >
      {/* Image */}
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          transition: "transform 0.4s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
        }}
      />

      {/* Overlay légende en bas */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background:
            "linear-gradient(to top, rgba(17,24,16,0.88) 0%, rgba(17,24,16,0) 100%)",
          padding: "1.5rem 1.25rem 1rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)",
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1.2,
            marginBottom: "0.25rem",
          }}
        >
          {item.title}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.75rem, 1.2vw, 0.82rem)",
            color: "var(--color-gold)",
            fontWeight: 400,
          }}
        >
          {item.lieu}
        </p>
      </div>
    </div>
  );
}

export default function Realisations() {
  return (
    <section
      id="realisations"
      style={{
        backgroundColor: "var(--color-cream)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* En-tête */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(0.7rem, 1.2vw, 0.8rem)",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "0.75rem",
            }}
          >
            Nos chantiers
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              fontWeight: 800,
              color: "var(--color-forest)",
              lineHeight: 1.1,
              marginBottom: "1rem",
            }}
          >
            Quelques-uns de nos chantiers récents
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "var(--color-text-light)",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            Construction neuve, rénovation, aménagement — chaque chantier
            témoigne de la rigueur que nous appliquons depuis 30 ans.
          </p>
        </div>

        {/* Grille de réalisations */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "clamp(0.875rem, 1.5vw, 1.25rem)",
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
