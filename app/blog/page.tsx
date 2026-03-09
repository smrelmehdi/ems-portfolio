import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Web Dev, CRM & Growth",
  description:
    "Practical articles on web development, CRM systems, lead generation, and digital marketing — written from 47+ real projects.",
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
    <main className="min-h-screen bg-white">
      {/* Terminal header */}
      <header className="section pt-28 md:pt-36 pb-12 md:pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-sm text-(--muted) hover:text-(--foreground) transition-colors mb-8 group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          <span className="text-green-600">cd</span> ~/
        </Link>
        <div className="rounded-2xl overflow-hidden border border-(--border) shadow-sm mb-10">
          {/* Window chrome */}
          <div className="bg-[#1a1a2e] px-4 py-3 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-3 font-mono text-xs text-white/40">smehdi.dev ~/writing</span>
          </div>
          {/* Terminal body */}
          <div className="bg-[#0f0f1a] px-5 md:px-8 py-5 font-mono text-sm space-y-1">
            <p>
              <span className="text-green-400/70">$ </span>
              <span className="text-white/70">whoami</span>
            </p>
            <p className="text-white/40 pl-4">mehdi — full-stack engineer &amp; growth partner, Dubai</p>
            <p className="mt-2">
              <span className="text-green-400/70">$ </span>
              <span className="text-white/70">ls ./blog --sort=newest</span>
            </p>
            <p className="text-white/40 pl-4">{posts.length} articles · web dev · crm · growth · marketing</p>
            <p className="mt-2 flex items-center gap-1">
              <span className="text-green-400/70">$ </span>
              <span className="inline-block w-2 h-4 bg-green-400/80 animate-pulse" />
            </p>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-(--foreground) mb-3">
          Writing
        </h1>
        <p className="text-(--muted) text-base md:text-lg max-w-xl">
          Practical articles on building web apps, CRM systems, and lead generation — based on real projects.
        </p>
      </header>

      {/* Post list */}
      <section className="section pb-24">
        {posts.length === 0 ? (
          <p className="font-mono text-sm text-(--muted)">{"// no posts yet — check back soon"}</p>
        ) : (
          <div className="divide-y divide-(--border)">
            {posts.map((post, index) => (
              <article key={post.slug} className="py-8 group">
                <Link href={`/blog/${post.slug}`} className="block">
                  {/* Number + tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-(--muted) tabular-nums select-none">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs font-medium px-2 py-0.5 rounded-md bg-(--primary)/8 text-(--primary)"
                      >
                        #{tag}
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
                  <div className="flex items-center gap-3 font-mono text-xs text-(--muted)">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                    <span className="opacity-40">//</span>
                    <span>{post.readingTime} min read</span>
                    <span className="ml-auto text-(--primary) font-semibold not-font-mono group-hover:underline">
                      read →
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
