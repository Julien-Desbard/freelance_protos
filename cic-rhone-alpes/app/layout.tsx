// ============================================================
// Layout racine — Space Grotesk (titres) + DM Sans (body)
// Métadonnées SEO + Schema.org LocalBusiness
// ============================================================

import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CIC Rhône-Alpes — Étanchéité, Résine & Traitement Humidité | Isère",
  description:
    "Spécialiste étanchéité toitures-terrasses, sols en résine CICOLOR et traitement de l'humidité depuis 1999. Qualibat, RGE. Diagnostic gratuit en Isère, Savoie, Rhône.",
  openGraph: {
    title: "CIC Rhône-Alpes — Étanchéité, Résine & Traitement Humidité",
    description:
      "Spécialiste depuis 1999 en Isère & Rhône-Alpes. Qualibat, RGE, garantie décennale. Diagnostic gratuit.",
    type: "website",
    locale: "fr_FR",
  },
};

const schemaOrgJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "CIC Rhône-Alpes",
  telephone: "+33476052918",
  address: {
    "@type": "PostalAddress",
    streetAddress: "185 route du Charmay",
    addressLocality: "Charancieu",
    postalCode: "38490",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Isère" },
    { "@type": "AdministrativeArea", name: "Savoie" },
    { "@type": "AdministrativeArea", name: "Rhône" },
    { "@type": "AdministrativeArea", name: "Ain" },
    { "@type": "AdministrativeArea", name: "Haute-Savoie" },
    { "@type": "AdministrativeArea", name: "Drôme" },
  ],
  description:
    "Entreprise spécialisée en étanchéité toitures-terrasses, sols en résine (CICOLOR), traitement de l'humidité et sols industriels depuis 1999. Certifiée Qualibat et RGE.",
  priceRange: "Diagnostic gratuit",
  foundingDate: "1999",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
