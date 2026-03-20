// ============================================================
// "use client" requis pour les event handlers onMouseEnter/Leave
"use client";

// Services — grille 4 prestations de VertiKALE
// 2 colonnes desktop / 2 tablette / 1 mobile
// Chaque carte : image en haut + icône Lucide + titre + description
// Fond sable-dark pour contraster avec le hero et la suite
// ============================================================

import Image from "next/image";
import { Shovel, Leaf, Scissors, RefreshCw } from "lucide-react";
import { prospect, type Service } from "@/lib/prospect-config";

// Correspondance nom d'icône (string dans la config) → composant Lucide
const ICONES: Record<string, React.ComponentType<{ size: number; strokeWidth: number }>> = {
  Shovel,
  Leaf,
  Scissors,
  RefreshCw,
};

/* Carte service individuelle */
function ServiceCard({ service, index }: { service: Service; index: number }) {
  // Récupère le bon composant icône selon la valeur dans la config
  const Icone = ICONES[service.icon] ?? Leaf;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "4px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
        border: "1px solid var(--color-sable-dark)",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "0 6px 24px rgba(42,74,46,0.10)";
        el.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Image en haut de la carte */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          flexShrink: 0,
          backgroundColor: "var(--color-sable-dark)",
        }}
      >
        <Image
          src={service.image}
          alt={`Prestation VertiKALE : ${service.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      {/* Contenu texte de la carte */}
      <div
        style={{
          padding: "clamp(1.25rem, 2.5vw, 1.75rem)",
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
          flexGrow: 1,
        }}
      >
        {/* Icône + numéro */}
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
              width: "46px",
              height: "46px",
              borderRadius: "50%",
              backgroundColor: "var(--color-sable-dark)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: "var(--color-foret)",
            }}
          >
            <Icone size={20} strokeWidth={1.5} />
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
            color: "var(--color-foret)",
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
              color: "var(--color-foret)",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            Ce que nous faisons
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
            Des interventions adaptées à chaque terrain, y compris les zones en
            pente et les accès difficiles.
          </p>
        </div>

        {/* ── Grille 4 services ──────────────────────────── */}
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
