// ============================================================
// "use client" requis pour la gestion du formulaire (useState)
"use client";

// Contact — formulaire devis + coordonnées de CB Crea-Bat
// Fond sombre (--color-dark) pour contraster avec les sections claires
// Formulaire statique : action mailto sur submit (prototype, pas de backend)
// 2 colonnes sur desktop, 1 colonne sur mobile
// ============================================================

import { useState } from "react";
import { prospect } from "@/lib/prospect-config";

export default function Contact() {
  // ── État du formulaire ──────────────────────────────────
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [projet, setProjet] = useState("");

  // ── Soumission — compose un mailto avec les données ─────
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const sujet = encodeURIComponent(prospect.cta.mailSubject);
    const corps = encodeURIComponent(
      `Nom : ${nom}\nTéléphone : ${telephone}\nEmail : ${email}\n\nDescription du projet :\n${projet}`
    );
    window.location.href = `mailto:${prospect.email}?subject=${sujet}&body=${corps}`;
  }

  // ── Style partagé pour les champs input/textarea ────────
  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "3px",
    padding: "0.85rem 1rem",
    fontFamily: "var(--font-body)",
    fontSize: "0.95rem",
    fontWeight: 300,
    color: "#ffffff",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <section
      id="contact"
      style={{
        backgroundColor: "var(--color-dark)",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* ── En-tête de section ─────────────────────────── */}
        <div
          style={{
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
            textAlign: "center",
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
            Contact
          </p>

          {/* H2 */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.15,
              marginBottom: "0.75rem",
            }}
          >
            Un projet d&apos;aménagement ? Parlons-en.
          </h2>

          {/* Sous-titre */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.05rem)",
              color: "rgba(255,255,255,0.55)",
              fontWeight: 300,
            }}
          >
            Réponse rapide — devis gratuit et sans engagement.
          </p>
        </div>

        {/* ── Contenu : formulaire + coordonnées ────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "clamp(2.5rem, 6vw, 5rem)",
            alignItems: "start",
          }}
        >
          {/* ── Formulaire ──────────────────────────────── */}
          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              {/* Champ Nom */}
              <div>
                <label
                  htmlFor="nom"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Nom
                </label>
                <input
                  id="nom"
                  type="text"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Votre nom et prénom"
                  required
                  style={inputStyle}
                  onFocus={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "var(--color-accent)")
                  }
                  onBlur={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "rgba(255,255,255,0.15)")
                  }
                />
              </div>

              {/* Champ Téléphone */}
              <div>
                <label
                  htmlFor="telephone"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Téléphone
                </label>
                <input
                  id="telephone"
                  type="tel"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  placeholder="06 XX XX XX XX"
                  style={inputStyle}
                  onFocus={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "var(--color-accent)")
                  }
                  onBlur={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "rgba(255,255,255,0.15)")
                  }
                />
              </div>

              {/* Champ Email */}
              <div>
                <label
                  htmlFor="email"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.fr"
                  style={inputStyle}
                  onFocus={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "var(--color-accent)")
                  }
                  onBlur={(e) =>
                    ((e.currentTarget as HTMLInputElement).style.borderColor =
                      "rgba(255,255,255,0.15)")
                  }
                />
              </div>

              {/* Champ Description du projet */}
              <div>
                <label
                  htmlFor="projet"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Description du projet
                </label>
                <textarea
                  id="projet"
                  value={projet}
                  onChange={(e) => setProjet(e.target.value)}
                  placeholder="Décrivez votre projet en quelques mots : type de travaux, surface approximative, commune..."
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) =>
                    ((e.currentTarget as HTMLTextAreaElement).style.borderColor =
                      "var(--color-accent)")
                  }
                  onBlur={(e) =>
                    ((e.currentTarget as HTMLTextAreaElement).style.borderColor =
                      "rgba(255,255,255,0.15)")
                  }
                />
              </div>

              {/* Bouton d'envoi */}
              <button
                type="submit"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "#ffffff",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  padding: "1rem 2rem",
                  borderRadius: "3px",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  transition: "background-color 0.2s ease",
                  textAlign: "center",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "var(--color-accent-dark)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "var(--color-accent)")
                }
              >
                Envoyer ma demande
              </button>

              {/* Note prototype */}
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.30)",
                  fontWeight: 300,
                  lineHeight: 1.5,
                }}
              >
                Ce formulaire ouvre votre client mail avec les informations pré-remplies.
              </p>
            </div>
          </form>

          {/* ── Coordonnées ─────────────────────────────── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            {/* Téléphone */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  marginBottom: "0.4rem",
                }}
              >
                Téléphone
              </p>
              <a
                href={`tel:${prospect.phoneRaw}`}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.3rem, 2.5vw, 1.6rem)",
                  fontWeight: 700,
                  color: "#ffffff",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--color-accent)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "#ffffff")
                }
              >
                {prospect.phone}
              </a>
            </div>

            {/* Ligne séparatrice */}
            <div
              style={{
                height: "1px",
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
            />

            {/* Email */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  marginBottom: "0.4rem",
                }}
              >
                Email
              </p>
              <a
                href={`mailto:${prospect.email}`}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.80)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--color-accent)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(255,255,255,0.80)")
                }
              >
                {prospect.email}
              </a>
            </div>

            {/* Ligne séparatrice */}
            <div
              style={{
                height: "1px",
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
            />

            {/* Adresse */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  marginBottom: "0.4rem",
                }}
              >
                Adresse
              </p>
              <address
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.70)",
                  fontStyle: "normal",
                  lineHeight: 1.6,
                }}
              >
                {prospect.address}
                <br />
                {prospect.city}
              </address>
            </div>

            {/* Ligne séparatrice */}
            <div
              style={{
                height: "1px",
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
            />

            {/* Zone d'intervention */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  marginBottom: "0.4rem",
                }}
              >
                Zone d&apos;intervention
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.70)",
                  lineHeight: 1.6,
                }}
              >
                {prospect.zone}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
