// ============================================================
// Page principale — composition des sections dans l'ordre du brief
// Hero → SavoirFaire → PourquoiER → Realisations →
// ZoneIntervention → CTA → Footer
// ============================================================

import Hero from "@/components/Hero";
import SavoirFaire from "@/components/SavoirFaire";
import PourquoiER from "@/components/PourquoiER";
import Realisations from "@/components/Realisations";
import ZoneIntervention from "@/components/ZoneIntervention";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <SavoirFaire />
      <PourquoiER />
      <Realisations />
      <ZoneIntervention />
      <CTA />
      <Footer />
    </main>
  );
}
