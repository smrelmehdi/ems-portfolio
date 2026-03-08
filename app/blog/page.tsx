import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical articles on web development, CRM systems, lead generation, and digital marketing — from 47+ projects shipped.",
  alternates: { canonical: "https://smehdi.dev/blog" },
  openGraph: {
    title: "Blog — Mehdi",
    description:
      "Practical articles on web development, CRM systems, lead generation, and digital marketing.",
    url: "https://smehdi.dev/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <div className="section pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-(--primary)" />
          <span className="text-xs font-semibold uppercase tracking-widest text-(--primary)">
            Writing
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-(--foreground) mb-4">
          Blog
        </h1>
        <p className="text-(--muted) text-base md:text-lg max-w-xl">
          Practical articles on building web apps, CRM systems, and lead generation — based on real projects.
        </p>
      </div>

      {/* Post list */}
      <div className="section pb-24">
        {posts.length === 0 ? (
          <p className="text-(--muted)">No posts yet. Check back soon.</p>
        ) : (
          <div className="divide-y divide-(--border)">
            {posts.map((post) => (
              <article key={post.slug} className="py-8 group">
                <Link href={`/blog/${post.slug}`} className="block">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-(--primary)/8 text-(--primary)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl md:text-2xl font-bold text-(--foreground) group-hover:text-(--primary) transition-colors mb-2 leading-snug">
                    {post.title}
                  </h2>

                  {/* Description */}
                  <p className="text-(--muted) text-sm md:text-base leading-relaxed mb-4 max-w-2xl">
                    {post.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-(--muted)">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span>·</span>
                    <span>{post.readingTime} min read</span>
                    <span className="ml-auto text-(--primary) font-medium text-xs group-hover:underline">
                      Read →
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
