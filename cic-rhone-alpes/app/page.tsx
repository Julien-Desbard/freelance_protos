// ============================================================
// Page principale — composition des sections dans l'ordre du brief
// Header → Hero → TrustBar → Services → Gallery →
// WhyCIC → Testimonials → ZoneIntervention → ContactCTA → Footer
// ============================================================

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import WhyCIC from "@/components/WhyCIC";
import Testimonials from "@/components/Testimonials";
import ZoneIntervention from "@/components/ZoneIntervention";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Gallery />
        <WhyCIC />
        <Testimonials />
        <ZoneIntervention />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
