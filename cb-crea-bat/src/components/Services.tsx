// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Services — grille 6 prestations de CB Crea-Bat
// 3 colonnes desktop / 2 tablette / 1 mobile
// Chaque carte : icône Lucide + titre + description
// Fond sable-dark pour contraster avec le hero et la suite
// ============================================================

import {
  Mountain,
  Layers,
  Landmark,
  Fence,
  Leaf,
  LayoutGrid,
} from "lucide-react";
import { prospect, type Service } from "@/lib/prospect-config";

// Correspondance nom d'icône (string dans la config) → composant Lucide
const ICONES: Record<string, React.ComponentType<{ size: number; strokeWidth: number }>> = {
  Mountain,
  Layers,
  Landmark,
  Fence,
  Leaf,
  LayoutGrid,
};

/* Carte service individuelle */
function ServiceCard({ service, index }: { service: Service; index: number }) {
  // Récupère le bon composant icône selon la valeur dans la config
  const Icone = ICONES[service.icon] ?? Mountain;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "4px",
        padding: "clamp(1.5rem, 3vw, 2rem)",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
        border: "1px solid var(--color-sable-dark)",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "0 6px 24px rgba(45,74,53,0.10)";
        el.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Numéro + icône */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Icône dans un cercle coloré */}
        <div
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            backgroundColor: "var(--color-sable-dark)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icone size={22} strokeWidth={1.5} />
        </div>

        {/* Numéro discret en haut à droite */}
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "2rem",
            fontWeight: 700,
            color: "var(--color-sable-dark)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Titre de la prestation */}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
          fontWeight: 700,
          color: "var(--color-terre)",
          lineHeight: 1.2,
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(0.88rem, 1.4vw, 0.95rem)",
          color: "var(--color-text-light)",
          fontWeight: 400,
          lineHeight: 1.65,
          flexGrow: 1,
        }}
      >
        {service.description}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      style={{
        backgroundColor: "var(--color-sable-dark)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* ── En-tête de section ─────────────────────────── */}
        <div
          style={{
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
            maxWidth: "640px",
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
            Nos prestations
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
            De A à Z, vos extérieurs entre de bonnes mains
          </h2>

          {/* Texte intro */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "var(--color-text-light)",
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            Terrassement, enrobé, maçonnerie, clôtures ou engazonnement —
            CB Crea-Bat prend en charge chaque étape de votre projet
            d&apos;aménagement extérieur.
          </p>
        </div>

        {/* ── Grille 6 services ──────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {prospect.services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
