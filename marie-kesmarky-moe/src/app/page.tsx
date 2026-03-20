// ============================================================
// Page principale — Marie Kesmarky, Maître d'œuvre TCE
// Assemblage des sections dans l'ordre du brief
// ============================================================

import Hero from "@/components/Hero";
import Positionnement from "@/components/Positionnement";
import Domaines from "@/components/Domaines";
import Process from "@/components/Process";
import PourquoiMarie from "@/components/PourquoiMarie";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* 1. Hero — accroche + photo façade rénovation */}
      <Hero />

      {/* 2. Positionnement — proposition de valeur */}
      <Positionnement />

      {/* 3. Domaines d'intervention — grille 4 cartes */}
      <Domaines />

      {/* 4. Process — 4 étapes sur fond texturé */}
      <Process />

      {/* 5. Pourquoi Marie — 3 différenciants */}
      <PourquoiMarie />

      {/* 6. CTA — contact, mailto + tel */}
      <CTA />

      {/* Footer — signature prototype */}
      <Footer />
    </main>
  );
}
