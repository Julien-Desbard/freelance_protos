import { prospect } from "@/lib/prospect-config";

export default function Approche() {
  return (
    <section
      id="approche"
      style={{
        backgroundColor: "#FAFAF8",
        padding: "7rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
              Notre méthode
            </span>
            <div
              style={{
                width: "2rem",
                height: "1px",
                backgroundColor: "#C9A96E",
              }}
            />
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
            Une approche claire,{" "}
            <em style={{ fontStyle: "italic" }}>du premier contact au résultat</em>
          </h2>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr auto 1fr",
            alignItems: "start",
            gap: "0",
          }}
          className="hidden md:grid"
        >
          {prospect.approche.map((step, index) => (
            <>
              {/* Step card */}
              <div
                key={step.step}
                style={{
                  textAlign: "center",
                  padding: "0 1.5rem",
                }}
              >
                {/* Step number */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "56px",
                    height: "56px",
                    border: "1px solid #C9A96E",
                    borderRadius: "50%",
                    marginBottom: "1.5rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.125rem",
                      fontWeight: 400,
                      color: "#C9A96E",
                    }}
                  >
                    {step.step}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.375rem",
                    fontWeight: 600,
                    color: "#1B2A4A",
                    marginBottom: "0.75rem",
                    lineHeight: 1.2,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "#6B7280",
                    lineHeight: 1.7,
                  }}
                >
                  {step.description}
                </p>
              </div>

              {/* Connector line between steps */}
              {index < prospect.approche.length - 1 && (
                <div
                  key={`connector-${index}`}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    paddingTop: "28px",
                  }}
                >
                  <div
                    style={{
                      width: "4rem",
                      height: "1px",
                      backgroundColor: "rgba(201, 169, 110, 0.35)",
                    }}
                  />
                </div>
              )}
            </>
          ))}
        </div>

        {/* Mobile steps — stacked */}
        <div
          style={{ display: "flex", flexDirection: "column", gap: "3rem" }}
          className="md:hidden"
        >
          {prospect.approche.map((step) => (
            <div
              key={step.step}
              style={{
                display: "flex",
                gap: "1.5rem",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "48px",
                  height: "48px",
                  border: "1px solid #C9A96E",
                  borderRadius: "50%",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1rem",
                    fontWeight: 400,
                    color: "#C9A96E",
                  }}
                >
                  {step.step}
                </span>
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#1B2A4A",
                    marginBottom: "0.5rem",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "#6B7280",
                    lineHeight: 1.7,
                  }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
