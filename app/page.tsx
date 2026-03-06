import Navbar from "@/components/navigation/Navbar";
import BentoHero from "@/components/hero/BentoHero";
import GradientBackground from "@/components/hero/GradientBackground";

export default function Home() {
  return (
    <main>
      <GradientBackground />
      <Navbar />
      <BentoHero />
    </main>
  );
}