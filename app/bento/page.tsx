import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import BentoHero from "@/components/hero/BentoHero";
import GradientBackground from "@/components/hero/GradientBackground";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function BentoDemo() {
  return (
    <main>
      <GradientBackground />
      <Navbar />
      <BentoHero />
    </main>
  );
}
