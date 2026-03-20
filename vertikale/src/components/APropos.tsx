// ============================================================
// À propos — présentation de VertiKALE
// Layout split : texte à gauche (60%), image à droite (40%)
// 3 points forts avec icônes Lucide (pas de KPIs inventés)
// Fond sable-dark pour alterner avec la section Zone
// ============================================================

import Image from "next/image";
import { Mountain, Truck, Users } from "lucide-react";
import { prospect, type PointFort } from "@/lib/prospect-config";

// Correspondance icône string → composant Lucide
const ICONES: Record<string, React.ComponentType<{ size: number; strokeWidth: number; color?: string }>> = {
  Mountain,
  Truck,
  Users,
};

/* Bloc point fort avec icône */
function PointFortItem({ point }: { point: PointFort }) {
  const Icone = ICONES[point.icon] ?? Mountain;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "1rem",
      }}
    >
      {/* Icône dans un carré arrondi */}
      <div
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "6px",
          backgroundColor: "rgba(92,158,49,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          color: "var(--color-accent)",
        }}
      >
        <Icone size={20} strokeWidth={1.5} />
      </div>

      {/* Texte du point fort */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            fontWeight: 700,
            color: "var(--color-foret)",
            marginBottom: "0.2rem",
          }}
        >
          {point.titre}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            fontWeight: 300,
            color: "var(--color-text-light)",
            lineHeight: 1.5,
          }}
        >
          {point.description}
        </p>
      </div>
    </div>
  );
}

export default function APropos() {
  return (
    <section
      id="a-propos"
      style={{
        backgroundColor: "var(--color-sable-dark)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          /* Layout asymétrique : 60/40 sur desktop, 1 colonne sur mobile */
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(2.5rem, 6vw, 5rem)",
          alignItems: "center",
        }}
      >
        {/* ── Colonne texte (gauche) ────────────────────── */}
        <div>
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
            À propos
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              color: "var(--color-foret)",
              lineHeight: 1.15,
              marginBottom: "1.75rem",
            }}
          >
            {prospect.apropos.titre}
          </h2>

          {/* Texte principal — les deux paragraphes du brief */}
          {prospect.apropos.texte.split("\n\n").map((para, i) => (
            <p
              key={i}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
                color: "var(--color-text)",
                fontWeight: 300,
                lineHeight: 1.8,
                marginBottom: i < prospect.apropos.texte.split("\n\n").length - 1 ? "1.25rem" : "2rem",
              }}
            >
              {para}
            </p>
          ))}

          {/* ── Trois points forts ──────────────────────── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
              paddingTop: "0.5rem",
              borderTop: "1px solid rgba(107,123,94,0.20)",
            }}
          >
            {prospect.pointsForts.map((point, i) => (
              <PointFortItem key={i} point={point} />
            ))}
          </div>
        </div>

        {/* ── Colonne image (droite) ────────────────────── */}
        <div
          style={{
            position: "relative",
            borderRadius: "4px",
            overflow: "hidden",
            aspectRatio: "4 / 5",
            backgroundColor: "var(--color-sable)",
          }}
        >
          <Image
            src={prospect.apropos.image}
            alt={prospect.apropos.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 40%",
            }}
          />

          {/* Barre accent en bas de l'image */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "4px",
              backgroundColor: "var(--color-accent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
