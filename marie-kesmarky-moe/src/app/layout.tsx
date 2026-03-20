// ============================================================
// Layout racine — charge les fonts et définit les métadonnées
// Fonts : Manrope (titres) + DM Sans (body)
// ============================================================

import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

/* Manrope — titres, eyebrows, labels */
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

/* DM Sans — texte courant, descriptions */
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marie Kesmarky — Maître d'œuvre en rénovation TCE, Chambéry & Savoie",
  description:
    "Maître d'œuvre indépendante en rénovation Tous Corps d'État. Rénovation énergétique, renforcement structurel, sécurisation bâti ancien. Chambéry et Savoie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
