import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Positionnement from "@/components/Positionnement";
import Expertises from "@/components/Expertises";
import Equipe from "@/components/Equipe";
import Approche from "@/components/Approche";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Positionnement />
      <Expertises />
      <Equipe />
      <Approche />
      <CTA />
      <Footer />
    </main>
  );
}
