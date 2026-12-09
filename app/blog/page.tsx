import BlogIndex from "@/components/redesign/BlogIndex";
import SiteFooter from "@/components/redesign/SiteFooter";
import AskTerminal from "@/components/redesign/AskTerminal";
import SiteNav from "@/components/redesign/SiteNav";
import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Web Dev, CRM & Growth",
  description:
    "Practical articles on web development, CRM systems, lead generation, and digital marketing — taken from real projects.",
  alternates: { canonical: "https://smehdi.dev/blog" },
  openGraph: {
    title: "Blog — Web Dev, CRM & Growth | Mehdi",
    description:
      "Practical articles on web development, CRM systems, lead generation, and digital marketing.",
    url: "https://smehdi.dev/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <BlogIndex posts={posts} />
      <SiteFooter />
      <AskTerminal />
      <SiteNav />
    </>
  );
}
