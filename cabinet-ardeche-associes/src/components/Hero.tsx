import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "680px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background — immeubles haussmanniens */}
      <Image
        src={prospect.heroImage}
        alt="Architecture haussmannienne — Anfray & Macqueron Avocats"
        fill
        priority
        style={{ objectFit: "cover", objectPosition: "center 30%" }}
        sizes="100vw"
      />

      {/* Gradient overlay — dense à gauche pour lisibilité, s'efface à droite */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, rgba(27,42,74,0.93) 0%, rgba(27,42,74,0.78) 40%, rgba(27,42,74,0.35) 70%, rgba(27,42,74,0.08) 100%)",
        }}
      />

      {/* Gold line accent at top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          backgroundColor: "#C9A96E",
        }}
      />

      {/* Content — centré verticalement, ancré à gauche */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "80px 2rem 0",
          width: "100%",
        }}
      >
        {/* Eyebrow — plus grand, bien lisible */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              width: "2.5rem",
              height: "1px",
              backgroundColor: "#C9A96E",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.875rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C9A96E",
            }}
          >
            Cabinet d&apos;avocats en droit social · Paris
          </span>
        </div>

        {/* Noms des associés — élément central, très visible */}
        <div style={{ marginBottom: "1.5rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.5rem, 8vw, 7rem)",
              fontWeight: 400,
              lineHeight: 0.95,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Anfray
          </h1>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              margin: "0.5rem 0",
            }}
          >
            <div
              style={{
                width: "3rem",
                height: "1px",
                backgroundColor: "rgba(201,169,110,0.5)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(201,169,110,0.8)",
              }}
            >
              &amp;
            </span>
            <div
              style={{
                width: "3rem",
                height: "1px",
                backgroundColor: "rgba(201,169,110,0.5)",
              }}
            />
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.5rem, 8vw, 7rem)",
              fontWeight: 400,
              lineHeight: 0.95,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Macqueron
          </h1>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.75)",
            marginBottom: "0.75rem",
            letterSpacing: "0.01em",
          }}
        >
          {prospect.tagline}
        </p>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.8rem, 1.2vw, 0.9rem)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.55)",
            marginBottom: "2.5rem",
            letterSpacing: "0.06em",
          }}
        >
          {prospect.subtitle}
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="#contact"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1B2A4A",
              backgroundColor: "#C9A96E",
              padding: "0.875rem 2rem",
              borderRadius: "2px",
              textDecoration: "none",
            }}
          >
            Premier entretien gratuit
          </a>
          <a
            href="#expertises"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#ffffff",
              backgroundColor: "transparent",
              border: "1px solid rgba(255,255,255,0.35)",
              padding: "0.875rem 2rem",
              borderRadius: "2px",
              textDecoration: "none",
            }}
          >
            Nos expertises
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          right: "2rem",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.65rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
            writingMode: "vertical-rl",
          }}
        >
          Découvrir
        </span>
        <div
          style={{
            width: "1px",
            height: "48px",
            background:
              "linear-gradient(to bottom, rgba(201,169,110,0.7), transparent)",
          }}
        />
      </div>
    </section>
  );
}
