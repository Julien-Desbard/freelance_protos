// ============================================================
// Page principale — composition des sections dans l'ordre du brief
// Hero → Services → Réalisations → À propos → Contact → Footer
// ============================================================

import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Realisations from "@/components/Realisations";
import APropos from "@/components/APropos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Realisations />
      <APropos />
      <Contact />
      <Footer />
    </main>
  );
}
