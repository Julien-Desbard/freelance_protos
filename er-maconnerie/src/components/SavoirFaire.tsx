// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// SavoirFaire — 4 cartes de services avec icônes Lucide
// Fond crème, grille 2×2 desktop, 1 colonne mobile
// Icônes : Building2, Hammer, Mountain, Fence
// ============================================================

import { Building2, Hammer, Mountain, Fence } from "lucide-react";
import { prospect, type Service } from "@/lib/prospect-config";

// Map icône string → composant Lucide
const iconMap = {
  Building2: Building2,
  Hammer: Hammer,
  Mountain: Mountain,
  Fence: Fence,
};

// Carte de service individuelle
function ServiceCard({ service }: { service: Service }) {
  const IconComponent = iconMap[service.icon as keyof typeof iconMap];

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #E8E0D0",
        borderRadius: "3px",
        padding: "clamp(1.75rem, 3vw, 2.5rem)",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        transition: "box-shadow 0.2s ease, transform 0.2s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "0 8px 32px rgba(30,58,47,0.10)";
        el.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Icône avec fond doré léger */}
      <div
        style={{
          width: "52px",
          height: "52px",
          backgroundColor: "rgba(212,162,76,0.12)",
          borderRadius: "3px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <IconComponent
          size={26}
          color="var(--color-gold)"
          strokeWidth={1.75}
        />
      </div>

      {/* Titre du service */}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.1rem, 2vw, 1.25rem)",
          fontWeight: 700,
          color: "var(--color-forest)",
          lineHeight: 1.2,
        }}
      >
        {service.title}
      </h3>

      {/* Description courte */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(0.88rem, 1.4vw, 0.95rem)",
          color: "var(--color-text-light)",
          lineHeight: 1.65,
        }}
      >
        {service.intro}
      </p>

      {/* Liste des prestations clés */}
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: "0.45rem",
          marginTop: "auto",
        }}
      >
        {service.prestations.map((item, i) => (
          <li
            key={i}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.82rem, 1.3vw, 0.88rem)",
              color: "var(--color-text)",
              display: "flex",
              alignItems: "flex-start",
              gap: "0.6rem",
            }}
          >
            {/* Puce dorée */}
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "var(--color-gold)",
                flexShrink: 0,
                marginTop: "0.45em",
              }}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SavoirFaire() {
  return (
    <section
      id="savoir-faire"
      style={{
        backgroundColor: "var(--color-cream)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* En-tête de section */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          {/* Eyebrow */}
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
            Ce que nous réalisons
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
            Notre savoir-faire
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "var(--color-text-light)",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            Du gros œuvre à l'aménagement extérieur, nous intervenons sur tous
            les aspects de votre projet de construction ou rénovation.
          </p>
        </div>

        {/* Grille 2×2 → responsive */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {prospect.services.map((service, i) => (
            <ServiceCard key={i} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
