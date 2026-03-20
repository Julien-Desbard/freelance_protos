// ============================================================
// Layout racine — charge les fonts et définit les métadonnées
// Fonts : Playfair Display (titres, 700) + Lato (body)
// SEO : title, description + Schema.org LocalBusiness
// ============================================================

import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

/* Playfair Display — titres élégants, niche paysagiste */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-playfair",
  display: "swap",
});

/* Lato — texte courant, lisible et aéré */
const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "CB Crea-Bat — Aménagement extérieur et terrassement en Savoie | Saint-Genix-les-Villages",
  description:
    "CB Crea-Bat réalise vos projets d'aménagement extérieur en Savoie : terrassement, cours en enrobé, maçonnerie paysagère, clôtures, terrasses, engazonnement. Devis gratuit.",
};

/* Schema.org LocalBusiness — améliore la visibilité Google local */
const schemaOrgJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "CB Crea-Bat",
  telephone: "+33668001464",
  email: "cbcreabat@yahoo.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "115 Chemin de la Tailla",
    addressLocality: "Saint-Genix-les-Villages",
    postalCode: "73240",
    addressCountry: "FR",
  },
  areaServed: [{ "@type": "AdministrativeArea", name: "Savoie" }],
  description:
    "Entreprise familiale d'aménagement extérieur et de terrassement à Saint-Genix-les-Villages. Cours en enrobé, maçonnerie paysagère, clôtures, terrasses, engazonnement. Interventions dans toute la Savoie.",
  priceRange: "Devis gratuit",
  foundingDate: "2020",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${lato.variable}`}>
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
