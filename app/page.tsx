import StackHero from "@/components/redesign/StackHero";
import StoryAltamimi from "@/components/redesign/StoryAltamimi";
import ChapterRail from "@/components/redesign/ChapterRail";
import StoryHeyYusuf from "@/components/redesign/StoryHeyYusuf";
import ServicesDeck from "@/components/redesign/ServicesDeck";
import StartProject from "@/components/redesign/StartProject";

import SiteFooter from "@/components/redesign/SiteFooter";
import AskTerminal from "@/components/redesign/AskTerminal";


export default function Home() {
  return (
    <main>
      <StackHero />
      <StoryAltamimi />
      <StoryHeyYusuf />
      <ServicesDeck />
      <StartProject />
      <SiteFooter />
      <AskTerminal />
      <ChapterRail />
    </main>
  );
}