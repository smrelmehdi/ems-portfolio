import StackHero from "@/components/redesign/StackHero";
import AboutIntro from "@/components/redesign/AboutIntro";
import StoryAltamimi, { WorkCue } from "@/components/redesign/StoryAltamimi";

import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WritingPreview from "@/components/sections/WritingPreview";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { getAllPosts } from "@/lib/blog";


export default async function Home() {
  const posts = getAllPosts().slice(0, 4);
  return (
    <main>
      <StackHero />
      <AboutIntro />
      <WorkCue />
      <StoryAltamimi />
      <Services />
      <Testimonials />
      <WritingPreview posts={posts} />
      <Contact />
      <Footer />
    </main>
  );
}