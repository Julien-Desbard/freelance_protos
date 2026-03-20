// ============================================================
// PourquoiMarie — 3 blocs différenciants côte à côte
// Fond --color-bg, colonnes aérées avec border-top copper
// Icônes Lucide : GraduationCap, HardHat, MessageSquare
// ============================================================

import { GraduationCap, HardHat, MessageSquare } from "lucide-react";
import { prospect, type Differenciant } from "@/lib/prospect-config";

// Mapping icône string → composant
const iconMap = {
  GraduationCap,
  HardHat,
  MessageSquare,
} as const;

type IconName = keyof typeof iconMap;

/* Composant d'un bloc différenciant */
function BlocDifferenciant({ item }: { item: Differenciant }) {
  const Icon = iconMap[item.icon as IconName];

  return (
    <div
      style={{
        flex: 1,
        minWidth: "200px",
        paddingTop: "2rem",
        borderTop: "3px solid var(--color-copper)",
      }}
    >
      {/* Icône */}
      {Icon && (
        <Icon
          size={28}
          style={{
            color: "var(--color-slate)",
            marginBottom: "1rem",
            opacity: 0.85,
          }}
          strokeWidth={1.8}
        />
      )}

      {/* Titre */}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.1rem, 2vw, 1.3rem)",
          fontWeight: 800,
          color: "var(--color-dark)",
          marginBottom: "0.75rem",
        }}
      >
        {item.title}
      </h3>

      {/* Corps */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.925rem",
          color: "var(--color-muted)",
          lineHeight: 1.7,
        }}
      >
        {item.body}
      </p>
    </div>
  );
}

export default function PourquoiMarie() {
  return (
    <section
      style={{
        backgroundColor: "var(--color-bg)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* En-tête */}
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
            Pourquoi Marie
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              color: "var(--color-dark)",
              maxWidth: "560px",
            }}
          >
            Ce qui fait la différence dans mon approche
          </h2>
        </div>

        {/* 3 blocs côte à côte (flex wrap pour mobile) */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(2rem, 5vw, 4rem)",
          }}
        >
          {prospect.differenciants.map((item, i) => (
            <BlocDifferenciant key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
