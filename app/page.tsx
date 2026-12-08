import StackHero from "@/components/redesign/StackHero";
import StoryAltamimi, { WorkCue } from "@/components/redesign/StoryAltamimi";
import StoryHeyYusuf from "@/components/redesign/StoryHeyYusuf";
import ServicesDeck from "@/components/redesign/ServicesDeck";
import StartProject from "@/components/redesign/StartProject";

import Testimonials from "@/components/sections/Testimonials";
import WritingPreview from "@/components/sections/WritingPreview";
import Footer from "@/components/sections/Footer";
import { getAllPosts } from "@/lib/blog";


export default async function Home() {
  const posts = getAllPosts().slice(0, 4);
  return (
    <main>
      <StackHero />
      <WorkCue />
      <StoryAltamimi />
      <StoryHeyYusuf />
      <ServicesDeck />
      <Testimonials />
      <WritingPreview posts={posts} />
      <StartProject />
      <Footer />
    </main>
  );
}