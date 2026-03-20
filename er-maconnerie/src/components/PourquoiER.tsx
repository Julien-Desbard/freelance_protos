// ============================================================
// PourquoiER — 3 différenciants côte à côte
// Fond crème alternatif (légèrement plus sombre)
// Icônes : Award, Users, MapPin
// Mise en page features épurée, sans cartes
// ============================================================

import { Award, Users, MapPin } from "lucide-react";
import { prospect, type Differenciant } from "@/lib/prospect-config";

const iconMap = {
  Award: Award,
  Users: Users,
  MapPin: MapPin,
};

function DifferenciantBlock({ item }: { item: Differenciant }) {
  const IconComponent = iconMap[item.icon as keyof typeof iconMap];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        padding: "clamp(1.75rem, 3vw, 2.5rem)",
        borderTop: "3px solid var(--color-gold)",
        backgroundColor: "#ffffff",
        borderRadius: "0 0 3px 3px",
        flex: "1 1 240px",
      }}
    >
      {/* Icône */}
      <div
        style={{
          width: "48px",
          height: "48px",
          backgroundColor: "var(--color-forest)",
          borderRadius: "3px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <IconComponent size={22} color="#ffffff" strokeWidth={1.75} />
      </div>

      {/* Titre */}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.1rem, 2vw, 1.2rem)",
          fontWeight: 700,
          color: "var(--color-forest)",
          lineHeight: 1.2,
        }}
      >
        {item.title}
      </h3>

      {/* Corps */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(0.88rem, 1.4vw, 0.95rem)",
          color: "var(--color-text-light)",
          lineHeight: 1.7,
        }}
      >
        {item.body}
      </p>
    </div>
  );
}

export default function PourquoiER() {
  return (
    <section
      id="pourquoi"
      style={{
        backgroundColor: "var(--color-cream-dark)",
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
            Pourquoi nous choisir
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
            Pourquoi ER Maçonnerie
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
            Trois raisons simples de nous confier votre projet.
          </p>
        </div>

        {/* Blocs côte à côte — flex wrap pour mobile */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {prospect.differenciants.map((item, i) => (
            <DifferenciantBlock key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
