import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `https://smehdi.dev/blog/${slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["Mehdi"],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl md:text-4xl font-bold mt-10 mb-4 text-(--foreground)" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-bold mt-10 mb-3 text-(--foreground)" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-semibold mt-8 mb-2 text-(--foreground)" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="my-4 text-(--muted) leading-relaxed text-base md:text-[17px]" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-4 pl-6 list-disc space-y-2 text-(--muted)" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-4 pl-6 list-decimal space-y-2 text-(--muted)" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-(--foreground)" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-(--primary) underline underline-offset-2 hover:opacity-80 transition-opacity"
      {...props}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-4 border-(--primary) pl-4 my-6 italic text-(--muted)"
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="bg-(--primary)/8 text-(--primary) px-1.5 py-0.5 rounded text-sm font-mono"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="bg-[#0f0f14] text-gray-200 rounded-2xl p-5 my-6 overflow-x-auto text-sm font-mono leading-relaxed"
      {...props}
    />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="border border-(--border) px-4 py-2 bg-(--primary)/6 text-(--foreground) font-semibold text-left"
      {...props}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="border border-(--border) px-4 py-2 text-(--muted)"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-(--border)" />,
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: "Mehdi",
      url: "https://smehdi.dev",
    },
    publisher: {
      "@type": "Person",
      name: "Mehdi",
      url: "https://smehdi.dev",
    },
    url: `https://smehdi.dev/blog/${slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
      {/* Back link + header */}
      <header className="section pt-24 md:pt-32">
        <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-sm text-(--muted) hover:text-(--foreground) transition-colors mb-8 group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          <span className="text-green-600">cd</span> /blog
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs font-medium px-2 py-0.5 rounded-md bg-(--primary)/8 text-(--primary)"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-(--foreground) mb-4">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-3 font-mono text-xs text-(--muted) pb-8 border-b border-(--border)">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          <span className="opacity-40">//</span>
          <span>{post.readingTime} min read</span>
          <span className="opacity-40">//</span>
          <span>Mehdi</span>
        </div>
        </div>
      </header>

      {/* Content */}
      <section className="section pb-24">
        <div className="max-w-3xl mx-auto">
          <MDXRemote source={post.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>
      </section>
      </article>

      {/* CTA */}
      <aside className="section pb-24">
        <div className="max-w-3xl mx-auto rounded-3xl bg-linear-to-br from-(--primary) to-purple-600 p-8 md:p-10 text-white">
          <p className="text-xs uppercase tracking-widest opacity-80 mb-3">Work with me</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 leading-snug">
            Want to build something like this?
          </h2>
          <p className="opacity-80 mb-6 text-sm md:text-base leading-relaxed">
            I&apos;m available for web development, CRM systems, and lead generation projects.
            Usually respond within a few hours.
          </p>
          <Link
            href="/#contact"
            className="inline-flex rounded-xl bg-white text-(--primary) px-6 py-3 text-sm font-semibold hover:bg-yellow-300 transition-colors"
          >
            Get in touch →
          </Link>
        </div>
      </aside>
    </main>
  );
}
