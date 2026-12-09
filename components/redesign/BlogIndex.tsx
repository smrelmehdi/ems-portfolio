"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PostMeta } from "@/lib/blog";
import s from "./BlogIndex.module.css";

const TOPICS: { id: string; label: string; tags: string[] }[] = [
  { id: "all", label: "All", tags: [] },
  { id: "realestate", label: "Real estate", tags: ["Real Estate", "ROI Calculator", "Off-Plan"] },
  { id: "crm", label: "CRM & automation", tags: ["CRM", "Marketing Automation", "Lead Generation"] },
  { id: "ads", label: "Ads & analytics", tags: ["Google Ads", "Meta Ads", "Paid Social", "Paid Advertising", "Analytics", "GA4"] },
  { id: "product", label: "Product & web", tags: ["Product", "Mobile UX", "Next.js", "Web Development", "Language Learning"] },
];

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [topic, setTopic] = useState("all");
  const counts = useMemo(
    () => Object.fromEntries(TOPICS.map((t) => [t.id, t.id === "all" ? posts.length : posts.filter((p) => p.tags.some((x) => t.tags.includes(x))).length])),
    [posts],
  );
  const shown = useMemo(() => {
    const t = TOPICS.find((x) => x.id === topic)!;
    return topic === "all" ? posts : posts.filter((p) => p.tags.some((x) => t.tags.includes(x)));
  }, [posts, topic]);
  const [first, ...rest] = shown;

  return (
    <main className={s.page}>
      <div className={s.top}>
        <Link href="/" className={s.back}>← Back to the site</Link>
        <Link href="/" className={s.brand} aria-label="Mehdi, home">
          Mehdi<span className={s.dot}>.</span>
        </Link>
      </div>

      <div className={s.wrap}>
        <motion.div initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
          <p className={s.term}>
            <span className={s.prompt}>›</span> ls ./blog · {posts.length} articles<span className={s.cursor} aria-hidden />
          </p>
          <h1 className={s.title}>
            Notes from <span className={s.serif}>the build.</span>
          </h1>
          <p className={s.sub}>Practical write-ups on websites, CRMs, ads and apps, taken from real projects and real numbers.</p>
        </motion.div>

        <div className={s.filters} role="tablist" aria-label="Topics">
          {TOPICS.filter((t) => counts[t.id] > 0).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={topic === t.id}
              className={`${s.chip} ${topic === t.id ? s.chipOn : ""}`}
              onClick={() => setTopic(t.id)}
            >
              {t.label}
              <span className={s.count}>{counts[t.id]}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={topic}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {first && (
              <Link href={`/blog/${first.slug}`} className={s.featured}>
                <div>
                  <p className={s.fKicker}>LATEST{topic !== "all" ? " IN THIS TOPIC" : ""}</p>
                  <h2 className={s.fTitle}>{first.title}</h2>
                  <p className={s.fDesc}>{first.description}</p>
                </div>
                <div className={s.fSide}>
                  {first.result && (
                    <div className={s.result}>
                      <p className={s.resultLabel}>RESULT</p>
                      <p className={s.resultText}>{first.result}</p>
                    </div>
                  )}
                  <span className={s.meta}>{fmt(first.date)} · {first.readingTime} min read</span>
                  <span className={s.fCta}>
                    Read the article <span className={s.arrow}>→</span>
                  </span>
                </div>
              </Link>
            )}

            <div className={s.list}>
              {rest.map((p, i) => (
                <motion.div key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.4 }}>
                  <Link href={`/blog/${p.slug}`} className={s.row}>
                    <span className={s.num}>{String(i + 2).padStart(2, "0")}</span>
                    <span>
                      <h3 className={s.rTitle}>{p.title}</h3>
                      <span className={s.rMeta}>
                        <span>{fmt(p.date)}</span>
                        <span>{p.readingTime} min read</span>
                        {p.result && <span>· {p.result}</span>}
                      </span>
                    </span>
                    <span className={s.rArrow} aria-hidden>
                      <span className={s.arrow}>→</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
