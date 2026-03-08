"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const posts = [
  {
    num: "01",
    tag: "CRM",
    tagColor: "text-violet-400",
    title: "Real-Time Lead Routing CRM with Next.js & Supabase",
    result: "Response time: 47 min → < 2 min",
    resultColor: "text-emerald-400",
    href: "/blog/crm-nextjs-supabase",
  },
  {
    num: "02",
    tag: "Paid Ads",
    tagColor: "text-orange-400",
    title: "The Landing Page That Fixed Our Google Ads ROI",
    result: "ROAS: -20% → 4.2x in 6 weeks",
    resultColor: "text-emerald-400",
    href: "/blog/google-ads-landing-page-that-converts",
  },
  {
    num: "03",
    tag: "Automation",
    tagColor: "text-blue-400",
    title: "Marketing Automation on a Budget: Where to Start",
    result: "Lead response: instant, 24/7, fully automated",
    resultColor: "text-emerald-400",
    href: "/blog/marketing-automation-budget-what-to-build-first",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const row = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function WritingPreview() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section py-20 md:py-28">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-(--primary)" />
            <span className="text-xs font-semibold uppercase tracking-widest text-(--primary)">
              Writing
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-none text-(--foreground)">
            From the Blog
          </h2>
        </div>
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-(--primary) hover:underline underline-offset-4 shrink-0"
        >
          All articles
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </motion.div>

      {/* Terminal card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="rounded-2xl overflow-hidden border border-(--border) shadow-lg"
      >
        {/* Chrome bar */}
        <div className="bg-[#12121e] px-4 py-3 flex items-center gap-2 border-b border-white/6">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-3 font-mono text-xs text-white/30">
            smehdi.dev ~/writing — latest posts
          </span>
        </div>

        {/* Terminal body */}
        <div className="bg-[#0d0d18] px-5 md:px-8 pt-5 pb-6">

          {/* Prompt line */}
          <p className="font-mono text-sm mb-5">
            <span className="text-green-400/70">$ </span>
            <span className="text-white/50">cat ./blog/latest --limit 3</span>
          </p>

          {/* Post rows */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            className="space-y-0 divide-y divide-white/6"
          >
            {posts.map((p) => (
              <motion.div key={p.num} variants={row}>
                <Link
                  href={p.href}
                  className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 py-4 hover:bg-white/3 -mx-5 md:-mx-8 px-5 md:px-8 transition-colors duration-200"
                >
                  {/* Number */}
                  <span className="font-mono text-xs text-white/20 tabular-nums shrink-0 hidden sm:block">
                    {p.num}
                  </span>

                  {/* Tag */}
                  <span className={`font-mono text-[11px] font-semibold shrink-0 ${p.tagColor}`}>
                    [{p.tag}]
                  </span>

                  {/* Title */}
                  <span className="flex-1 text-sm text-white/70 group-hover:text-white transition-colors leading-snug">
                    {p.title}
                  </span>

                  {/* Result — hidden on mobile */}
                  <span className={`font-mono text-[11px] shrink-0 hidden md:block ${p.resultColor}`}>
                    // {p.result}
                  </span>

                  {/* Arrow */}
                  <span className="text-white/20 group-hover:text-white/60 transition-colors text-sm shrink-0 hidden sm:block">
                    →
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Blinking cursor */}
          <p className="font-mono text-sm mt-4">
            <span className="text-green-400/70">$ </span>
            <span className="inline-block w-2 h-4 bg-green-400/70 animate-pulse align-middle" />
          </p>
        </div>
      </motion.div>

    </section>
  );
}
