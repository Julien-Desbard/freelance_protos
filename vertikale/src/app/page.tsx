// ============================================================
// Page principale — composition des sections dans l'ordre du brief
// Hero → Services → Zone d'intervention → À propos → Contact → Footer
// ============================================================

import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ZoneIntervention from "@/components/ZoneIntervention";
import APropos from "@/components/APropos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <ZoneIntervention />
      <APropos />
      <Contact />
      <Footer />
    </main>
  );
}
