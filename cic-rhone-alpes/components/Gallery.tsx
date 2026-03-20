// ============================================================
// "use client" requis pour les tabs et la lightbox
"use client";

// Gallery — grille de réalisations avec filtres par catégorie
// yet-another-react-lightbox pour le zoom photo
// ============================================================

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { prospect } from "@/lib/prospect-config";

const tabs = [
  { id: "tout", label: "Tout" },
  { id: "resine", label: "Résine" },
  { id: "etancheite", label: "Étanchéité" },
  { id: "humidite", label: "Humidité" },
  { id: "industriel", label: "Industriel" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("tout");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered =
    activeTab === "tout"
      ? prospect.gallery
      : prospect.gallery.filter((img) => img.category === activeTab);

  const slides = filtered.map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  return (
    <section
      id="realisations"
      style={{
        backgroundColor: "var(--color-light-alt)",
        padding: "clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* En-tête section */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--color-amber)",
              marginBottom: "0.75rem",
            }}
          >
            Nos réalisations
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              color: "var(--color-navy)",
              lineHeight: 1.15,
            }}
          >
            Des chantiers qui parlent d'eux-mêmes
          </h2>
        </div>

        {/* Tabs filtres */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            justifyContent: "center",
            marginBottom: "2.5rem",
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: activeTab === tab.id ? "#ffffff" : "var(--color-navy)",
                backgroundColor:
                  activeTab === tab.id ? "var(--color-navy)" : "#ffffff",
                border: `1.5px solid ${activeTab === tab.id ? "var(--color-navy)" : "var(--color-border)"}`,
                padding: "0.5rem 1.25rem",
                borderRadius: "3px",
                cursor: "pointer",
                transition: "all 0.2s ease",
                letterSpacing: "0.02em",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grille photos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1rem",
          }}
        >
          {filtered.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              onClick={() => setLightboxIndex(i)}
              style={{
                position: "relative",
                aspectRatio: "4/3",
                overflow: "hidden",
                borderRadius: "5px",
                cursor: "pointer",
                background: "none",
                border: "none",
                padding: 0,
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")
                }
              />
              {/* Badge catégorie */}
              <span
                style={{
                  position: "absolute",
                  bottom: "0.6rem",
                  left: "0.6rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#ffffff",
                  backgroundColor: "var(--color-amber)",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "2px",
                }}
              >
                {img.categoryLabel}
              </span>
            </button>
          ))}
        </div>

        {/* CTA galerie */}
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              color: "var(--color-text-muted)",
              marginBottom: "1.25rem",
            }}
          >
            Plus de 50 chantiers documentés en Isère, Savoie et Rhône
          </p>
          <a
            href="#contact"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "var(--color-navy)",
              border: "2px solid var(--color-navy)",
              padding: "0.75rem 2rem",
              borderRadius: "3px",
              display: "inline-block",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "var(--color-navy)";
              el.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "transparent";
              el.style.color = "var(--color-navy)";
            }}
          >
            Discuter de votre projet
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
      />
    </section>
  );
}
