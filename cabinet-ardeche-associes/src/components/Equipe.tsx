import Image from "next/image";
import { prospect } from "@/lib/prospect-config";

export default function Equipe() {
  return (
    <section
      id="equipe"
      style={{
        backgroundColor: "#ffffff",
        padding: "7rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: "4rem",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.25rem",
              }}
            >
              <div
                style={{
                  width: "2rem",
                  height: "1px",
                  backgroundColor: "#C9A96E",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                }}
              >
                Le cabinet
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 400,
                color: "#1B2A4A",
                lineHeight: 1.15,
              }}
            >
              Deux associés fondateurs,{" "}
              <br />
              <em style={{ fontStyle: "italic" }}>une vision partagée</em>
            </h2>
          </div>
        </div>

        {/* Team grid — 2 fondateurs, centré */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "3rem",
            maxWidth: "860px",
          }}
          className="grid-cols-1 sm:grid-cols-2"
        >
          {prospect.equipe.map((member) => (
            <div key={member.name}>
              {/* Photo */}
              <div
                style={{
                  position: "relative",
                  height: "360px",
                  overflow: "hidden",
                  backgroundColor: "#F2F0EB",
                  marginBottom: "1.5rem",
                }}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Gold bottom bar */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    backgroundColor: "#C9A96E",
                  }}
                />
              </div>

              {/* Info */}
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "#1B2A4A",
                  marginBottom: "0.375rem",
                  letterSpacing: "0.01em",
                }}
              >
                {member.name}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  color: "#C9A96E",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: "0.625rem",
                }}
              >
                {member.role}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "#9CA3AF",
                  lineHeight: 1.6,
                }}
              >
                {member.parcours}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
