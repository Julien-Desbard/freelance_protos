import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

export default function Positionnement() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        padding: "7rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }}
        className="grid-cols-1 md:grid-cols-2"
      >
        {/* Left — title & image */}
        <div style={{ position: "relative" }}>
          {/* Gold accent line */}
          <div
            style={{
              width: "3rem",
              height: "2px",
              backgroundColor: "#C9A96E",
              marginBottom: "2rem",
            }}
          />

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "#1B2A4A",
              marginBottom: "2.5rem",
              letterSpacing: "-0.01em",
            }}
          >
            S&apos;associer suppose{" "}
            <em style={{ fontStyle: "italic", color: "#C9A96E" }}>
              une vision commune
            </em>
          </h2>

          {/* Image */}
          <div
            style={{
              position: "relative",
              height: "320px",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <Image
              src={prospect.positionnementImage}
              alt="Détail juridique — reliure et contrat"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Gold corner accent */}
            <div
              style={{
                position: "absolute",
                bottom: "-1rem",
                right: "-1rem",
                width: "80px",
                height: "80px",
                border: "2px solid #C9A96E",
                borderRadius: "2px",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Right — text + stats */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.0625rem",
              fontWeight: 300,
              lineHeight: 1.8,
              color: "#4B5563",
              marginBottom: "1.5rem",
            }}
          >
            Pierre Anfray et Marc Macqueron partagent la même approche
            pragmatique, stratégique et humaine du droit social. C&apos;est
            cette conviction commune qui les a conduits à cocréer ce cabinet
            dédié exclusivement aux entreprises et à leurs dirigeants.
          </p>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.0625rem",
              fontWeight: 300,
              lineHeight: 1.8,
              color: "#4B5563",
              marginBottom: "3rem",
            }}
          >
            Ici, chaque dossier est traité avec la même rigueur : un
            interlocuteur identifié, une analyse claire des options, et un
            engagement jusqu&apos;au résultat. Pas de turnover entre
            collaborateurs — votre avocat vous connaît et reste joignable.
          </p>

          {/* Stats grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
              paddingTop: "2rem",
              borderTop: "1px solid rgba(201, 169, 110, 0.25)",
            }}
          >
            {prospect.stats.map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2rem",
                    fontWeight: 600,
                    color: "#1B2A4A",
                    lineHeight: 1,
                    marginBottom: "0.375rem",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.75rem",
                    fontWeight: 400,
                    color: "#9CA3AF",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
