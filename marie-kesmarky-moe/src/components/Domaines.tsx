// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Domaines — grille 4 cartes avec icônes Lucide
// Fond blanc, icône copper, hover border-top copper
// ============================================================

import { Flame, BrickWall, Shield, Wrench } from "lucide-react";
import { prospect, type Domaine } from "@/lib/prospect-config";

// Mapping nom d'icône (string dans config) → composant Lucide
const iconMap = {
  Flame,
  BrickWall,
  Shield,
  Wrench,
} as const;

type IconName = keyof typeof iconMap;

/* Composant carte individuelle */
function DomaineCard({ domaine }: { domaine: Domaine }) {
  const Icon = iconMap[domaine.icon as IconName];

  return (
    <div
      style={{
        backgroundColor: "var(--color-surface)",
        padding: "2rem",
        borderRadius: "4px",
        borderTop: "3px solid transparent",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderTopColor = "var(--color-copper)";
        el.style.boxShadow = "0 4px 24px rgba(44,62,80,0.10)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderTopColor = "transparent";
        el.style.boxShadow = "none";
      }}
    >
      {/* Icône */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "48px",
          height: "48px",
          backgroundColor: "rgba(232, 113, 58, 0.10)",
          borderRadius: "8px",
          marginBottom: "1.25rem",
        }}
      >
        {Icon && (
          <Icon
            size={24}
            style={{ color: "var(--color-copper)" }}
            strokeWidth={1.8}
          />
        )}
      </div>

      {/* Titre */}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1rem, 1.6vw, 1.125rem)",
          fontWeight: 700,
          color: "var(--color-dark)",
          marginBottom: "0.875rem",
          lineHeight: 1.25,
        }}
      >
        {domaine.title}
      </h3>

      {/* 2 lignes de description */}
      {domaine.lines.map((line, i) => (
        <p
          key={i}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            color: "var(--color-muted)",
            lineHeight: 1.65,
            marginBottom: i === 0 ? "0.5rem" : 0,
          }}
        >
          {line}
        </p>
      ))}
    </div>
  );
}

export default function Domaines() {
  return (
    <section
      id="domaines"
      style={{
        backgroundColor: "var(--color-surface)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* En-tête de section */}
        <div style={{ marginBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-copper)",
              marginBottom: "0.75rem",
            }}
          >
            Domaines d&apos;intervention
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              color: "var(--color-dark)",
              maxWidth: "520px",
            }}
          >
            Ce que je pilote sur le terrain
          </h2>
        </div>

        {/* Grille 4 cartes : 1 col mobile → 2 col tablette → 4 col desktop */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "1.5rem" }}
        >
          {prospect.domaines.map((domaine, i) => (
            <DomaineCard key={i} domaine={domaine} />
          ))}
        </div>
      </div>
    </section>
  );
}
