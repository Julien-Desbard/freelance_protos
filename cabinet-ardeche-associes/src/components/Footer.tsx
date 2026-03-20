import { prospect } from "@/lib/prospect-config";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#141E35",
        padding: "2.5rem 2rem",
        borderTop: "1px solid rgba(201, 169, 110, 0.15)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        {/* Cabinet name */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.125rem" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1rem",
              fontWeight: 500,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.02em",
            }}
          >
            {prospect.name}
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 300,
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "0.05em",
            }}
          >
            {prospect.address}
          </span>
        </div>

        {/* Signature freelance */}
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 300,
              color: "rgba(255,255,255,0.3)",
              lineHeight: 1.6,
            }}
          >
            Prototype réalisé par{" "}
            <span style={{ color: "rgba(201, 169, 110, 0.6)" }}>
              Julien Desbard
            </span>{" "}
            — Développeur Web Freelance
            <br />
            julien.desbard@gmail.com · 06 69 12 08 85
          </p>
        </div>
      </div>
    </footer>
  );
}
