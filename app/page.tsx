import StackHero from "@/components/redesign/StackHero";
import StoryAltamimi, { WorkCue } from "@/components/redesign/StoryAltamimi";
import StoryHeyYusuf from "@/components/redesign/StoryHeyYusuf";
import ServicesDeck from "@/components/redesign/ServicesDeck";
import StartProject from "@/components/redesign/StartProject";

import Footer from "@/components/sections/Footer";


export default function Home() {
  return (
    <main>
      <StackHero />
      <WorkCue />
      <StoryAltamimi />
      <StoryHeyYusuf />
      <ServicesDeck />
      <StartProject />
      <Footer />
    </main>
  );
}