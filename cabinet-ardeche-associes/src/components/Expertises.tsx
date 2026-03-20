import { Briefcase, Users, Scale, Shield } from "lucide-react";
import { prospect } from "@/lib/prospect-config";

const iconMap = {
  Briefcase,
  Users,
  Scale,
  Shield,
} as const;

type IconName = keyof typeof iconMap;

export default function Expertises() {
  return (
    <section
      id="expertises"
      style={{
        backgroundColor: "#FAFAF8",
        padding: "7rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.25rem",
            }}
          >
            <div
              style={{ width: "2rem", height: "1px", backgroundColor: "#C9A96E" }}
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
              Nos domaines
            </span>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 400,
              color: "#1B2A4A",
              lineHeight: 1.15,
              maxWidth: "560px",
            }}
          >
            Quatre domaines d&apos;expertise au service de votre activité
          </h2>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1.5px",
            backgroundColor: "rgba(201, 169, 110, 0.15)",
            border: "1.5px solid rgba(201, 169, 110, 0.15)",
          }}
          className="grid-cols-1 sm:grid-cols-2"
        >
          {prospect.services.map((service) => {
            const Icon = iconMap[service.icon as IconName];
            return (
              <div
                key={service.title}
                style={{
                  backgroundColor: "#ffffff",
                  padding: "2.5rem",
                  transition: "background-color 0.2s ease",
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(201, 169, 110, 0.1)",
                    borderRadius: "4px",
                    marginBottom: "1.5rem",
                  }}
                >
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    color="#C9A96E"
                  />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.375rem",
                    fontWeight: 600,
                    color: "#1B2A4A",
                    marginBottom: "0.75rem",
                    letterSpacing: "0.01em",
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9375rem",
                    fontWeight: 300,
                    color: "#6B7280",
                    lineHeight: 1.7,
                  }}
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
