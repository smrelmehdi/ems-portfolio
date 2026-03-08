import Navbar from "@/components/navigation/Navbar";
import BentoHero from "@/components/hero/BentoHero";
import GradientBackground from "@/components/hero/GradientBackground";
import CaseStudies from "@/components/sections/CaseStudies";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WritingPreview from "@/components/sections/WritingPreview";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";


export default function Home() {
  return (
    <main>
      <GradientBackground />
      <Navbar />
      <BentoHero />
      <CaseStudies />
      <Services />
      <Testimonials />
      <WritingPreview />
      <Contact />
      <Footer />
    </main>
  );
}