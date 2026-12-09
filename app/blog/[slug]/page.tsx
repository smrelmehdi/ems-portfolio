import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ReadingProgress from "@/components/redesign/ReadingProgress";
import SiteFooter from "@/components/redesign/SiteFooter";
import AskTerminal from "@/components/redesign/AskTerminal";
import SiteNav from "@/components/redesign/SiteNav";
import s from "@/components/redesign/BlogPost.module.css";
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
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className={s.tableWrap}>
      <table {...props} />
    </div>
  ),
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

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
      "@id": "https://smehdi.dev/#person",
    },
    publisher: {
      "@id": "https://smehdi.dev/#person",
    },
    url: `https://smehdi.dev/blog/${slug}`,
    keywords: post.tags.join(", "),
  };

  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === slug);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : null;

  return (
    <>
      <main className={s.page}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ReadingProgress className={s.progress} />

        <div className={s.top}>
          <Link href="/blog" className={s.back}>← All articles</Link>
          <Link href="/" className={s.brand} aria-label="Mehdi, home">
            Mehdi<span className={s.dot}>.</span>
          </Link>
        </div>

        <article>
          <header className={s.head}>
            {post.tags[0] && <p className={s.kicker}>{post.tags.slice(0, 3).join(" · ")}</p>}
            <h1 className={s.title}>{post.title}</h1>
            {post.description && <p className={s.desc}>{post.description}</p>}
            <div className={s.meta}>
              <span className={s.author}>
                <span className={s.avatar}>
                  <Image src="/mehdi.jpg" alt="" fill sizes="34px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
                </span>
                Mehdi
              </span>
              <span className={s.sep}>·</span>
              <time dateTime={post.date}>{fmt(post.date)}</time>
              <span className={s.sep}>·</span>
              <span>{post.readingTime} min read</span>
            </div>
            {post.result && (
              <div className={s.result}>
                <span className={s.resultLabel}>RESULT</span>
                <p className={s.resultText}>{post.result}</p>
              </div>
            )}
          </header>

          <div className={s.body}>
            <MDXRemote source={post.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </div>
        </article>

        <aside className={s.end}>
          <div className={s.card}>
            <div className={s.cardTop}>
              <span className={s.cardPhoto}>
                <Image src="/mehdi.jpg" alt="Mehdi" fill sizes="56px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
              </span>
              <div>
                <p className={s.cardName}>Mehdi<span className={s.dot}>.</span></p>
                <p className={s.cardRole}>Developer + marketer · Dubai</p>
              </div>
            </div>
            <p className={s.cardText}>I design it, I build it, then I make sure it sells. Want something like this for your business?</p>
            <Link href="/#contact" className={s.cta}>
              Start a project <span className={s.arrow}>→</span>
            </Link>
          </div>
          {next && (
            <Link href={`/blog/${next.slug}`} className={s.next}>
              <span className={s.nextLabel}>NEXT ARTICLE</span>
              <h2 className={s.nextTitle}>{next.title}</h2>
              <span className={s.nextGo}>
                Read next <span className={s.arrow}>→</span>
              </span>
            </Link>
          )}
        </aside>
      </main>
      <SiteFooter />
      <AskTerminal />
      <SiteNav />
    </>
  );
}
