import Navbar from "@/components/navigation/Navbar";
import BentoHero from "@/components/hero/BentoHero";
import GradientBackground from "@/components/hero/GradientBackground";

import CaseStudyFeature from "@/components/sections/CaseStudyFeature";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WritingPreview from "@/components/sections/WritingPreview";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import CaseStudies from "@/components/sections/CaseStudies";
import { getAllPosts } from "@/lib/blog";


export default async function Home() {
  const posts = getAllPosts().slice(0, 4);
  return (
    <main>
      <GradientBackground />
      <Navbar />
      <BentoHero />
      <CaseStudyFeature />
      <Services />
      <Testimonials />
      <WritingPreview posts={posts} />
      <Contact />
      <Footer />
    </main>
  );
}