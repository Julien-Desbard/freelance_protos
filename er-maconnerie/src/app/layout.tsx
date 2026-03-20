// ============================================================
// Layout racine — charge les fonts et définit les métadonnées
// Fonts : Outfit (titres, 700/800) + Source Sans 3 (body)
// SEO : title, description + Schema.org LocalBusiness
// ============================================================

import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";

/* Outfit — titres, labels, eyebrows */
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

/* Source Sans 3 — texte courant, descriptions */
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ER Maçonnerie — Maçon au Pont-de-Beauvoisin | 30 ans d'expérience",
  description:
    "Entreprise de maçonnerie familiale au Pont-de-Beauvoisin (38). Construction, rénovation, extension, terrassement. Isère & Savoie. Devis gratuit.",
};

/* Schema.org LocalBusiness — améliore la visibilité Google local */
const schemaOrgJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "ER Maçonnerie",
  telephone: "+33616849475",
  address: {
    "@type": "PostalAddress",
    streetAddress: "939 avenue de la bergerie",
    addressLocality: "Le Pont-de-Beauvoisin",
    postalCode: "38480",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Isère" },
    { "@type": "AdministrativeArea", name: "Savoie" },
  ],
  description:
    "Entreprise familiale de maçonnerie au Pont-de-Beauvoisin. Construction neuve, rénovation, extension, terrassement et aménagement extérieur en Isère et Savoie.",
  priceRange: "Devis gratuit",
  foundingDate: "1994",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${sourceSans.variable}`}>
      <head>
        {/* Schema.org LocalBusiness en JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
