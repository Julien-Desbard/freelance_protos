import { Mail, Phone, MapPin } from "lucide-react";
import { prospect } from "@/lib/prospect-config";

export default function CTA() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "#1B2A4A",
        padding: "7rem 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background pattern */}
      <div
        style={{
          position: "absolute",
          top: "-40%",
          right: "-10%",
          width: "600px",
          height: "600px",
          border: "1px solid rgba(201, 169, 110, 0.08)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "0%",
          width: "400px",
          height: "400px",
          border: "1px solid rgba(201, 169, 110, 0.06)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }}
        className="grid-cols-1 md:grid-cols-2"
      >
        {/* Left — text */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.5rem",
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
              Prise de contact
            </span>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 400,
              color: "#ffffff",
              lineHeight: 1.15,
              marginBottom: "1.5rem",
            }}
          >
            {prospect.cta.headline}
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              fontWeight: 300,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
            }}
          >
            {prospect.cta.subline}
          </p>

          {/* Contact buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <a
              href={prospect.cta.action}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "#1B2A4A",
                backgroundColor: "#C9A96E",
                padding: "1rem 2rem",
                borderRadius: "2px",
                textDecoration: "none",
                width: "fit-content",
              }}
            >
              <Mail size={16} strokeWidth={1.5} />
              Écrire au cabinet
            </a>

            <a
              href={`tel:${prospect.phone.replace(/\s/g, "")}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                fontWeight: 400,
                color: "rgba(255,255,255,0.8)",
                textDecoration: "none",
              }}
            >
              <Phone size={15} strokeWidth={1.5} color="#C9A96E" />
              {prospect.phone}
            </a>
          </div>
        </div>

        {/* Right — info card */}
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(201, 169, 110, 0.2)",
            borderRadius: "4px",
            padding: "2.5rem",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.375rem",
              fontWeight: 600,
              color: "#ffffff",
              marginBottom: "2rem",
              letterSpacing: "0.01em",
            }}
          >
            Informations pratiques
          </h3>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <MapPin size={16} strokeWidth={1.5} color="#C9A96E" style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#C9A96E",
                    marginBottom: "0.25rem",
                  }}
                >
                  Adresse
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9375rem",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.75)",
                    lineHeight: 1.6,
                  }}
                >
                  {prospect.address}
                </div>
              </div>
            </div>

            <div
              style={{
                height: "1px",
                backgroundColor: "rgba(201, 169, 110, 0.15)",
              }}
            />

            <div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "0.5rem",
                }}
              >
                Premier entretien
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.6,
                }}
              >
                Gratuit · 30 minutes · Sans engagement
                <br />
                En présentiel ou en visioconférence
              </p>
            </div>

            <div
              style={{
                height: "1px",
                backgroundColor: "rgba(201, 169, 110, 0.15)",
              }}
            />

            <div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "0.5rem",
                }}
              >
                Zone d&apos;intervention
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                Lyon et Rhône-Alpes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
