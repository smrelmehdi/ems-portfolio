import Navbar from "@/components/navigation/Navbar";
import BentoHero from "@/components/hero/BentoHero";
import GradientBackground from "@/components/hero/GradientBackground";
import CaseStudies from "@/components/sections/CaseStudies";
import CaseStudyAltamimi from "@/components/sections/CaseStudyAltamimi";


export default function Home() {
  return (
    <main>
      <GradientBackground />
      <Navbar />
      <BentoHero />
      <CaseStudies />
      
    </main>
  );
}