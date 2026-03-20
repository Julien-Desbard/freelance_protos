// ============================================================
// Layout racine — charge les fonts et définit les métadonnées
// Fonts : Playfair Display (titres, 700) + Lato (body)
// SEO : title, description + Schema.org LocalBusiness
// ============================================================

import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

/* Playfair Display — titres élégants, niche espaces verts */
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
    "VertiKALE — Entretien d'espaces verts en Savoie | Vérel-de-Montbel",
  description:
    "VertiKALE réalise vos travaux d'entretien d'espaces verts en Savoie : débroussaillage, tonte de pelouse, taille de haies. Intervention sur terrains en pente et zones difficiles. Devis gratuit.",
};

/* Schema.org LocalBusiness — améliore la visibilité Google local */
const schemaOrgJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "VertiKALE",
  telephone: "+33626043051",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vérel-de-Montbel",
    postalCode: "73330",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Avant-Pays savoyard" },
    { "@type": "City", name: "Chambéry" },
  ],
  description:
    "Entretien d'espaces verts en Savoie : débroussaillage, tonte, taille de haies. Spécialiste des terrains en pente et zones difficiles d'accès.",
  priceRange: "Devis gratuit",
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
