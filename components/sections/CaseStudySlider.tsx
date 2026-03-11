"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";

// ─── Data (inlined from caseStudySliderData.ts) ──────────────────────────────

const content = {
  id: "real-estate-digital-platform",
  liveUrl: "https://altamimirealestate.com/",
  label: "CASE STUDY",
  title: "Real Estate Digital Platform",
  description:
    "Full digital ecosystem built for a Dubai real estate brokerage.",
  metrics: [
    { value: "−89%", label: "response time" },
    { value: "45%", label: "efficiency gain" },
    { value: "3×", label: "agent productivity" },
    { value: "120", label: "hours saved / month" },
  ],
  problem:
    "Real estate leads were distributed manually. Response times were slow, and agents spent hours on admin instead of closing deals.",
  solution:
    "Automated system with CRM dashboards, intelligent lead routing, and investor-facing tools—so every lead is captured, scored, and assigned without delay.",
  workflowSteps: [
    "Lead Capture",
    "Auto Route",
    "Agent Assignment",
    "Follow-up",
    "Deal Tracking",
  ],
  systemsBuilt: [
    "Website Platform",
    "CRM Dashboard",
    "Mobile App",
    "ROI Calculator",
    "Marketing Funnel",
  ],
  techTags: ["Next.js", "Supabase", "Postgres", "Node.js", "Vercel"],
  previews: [
    {
      id: "website",
      title: "Website Platform",
      description:
        "Luxury listing experience with dynamic CMS and automated SEO.",
      href: "https://altamimirealestate.com/",
    },
    {
      id: "crm",
      title: "CRM Dashboard",
      description:
        "Lead routing, agent workflows, and pipeline visibility in one place.",
    },
    {
      id: "roi",
      title: "ROI Calculator",
      description:
        "Interactive tool for investors—scenario modeling and export.",
    },
    {
      id: "mobile",
      title: "Mobile App",
      description:
        "Agent-ready experience for on-the-go follow-ups and alerts.",
    },
  ],
  funnelSteps: [
    "Meta Ads",
    "Landing Pages",
    "Lead Capture",
    "CRM Routing",
    "Agent Assignment",
    "Deal Tracking",
  ],
  impactMetrics: [
    { value: "2100+", label: "leads per month" },
    { value: "85%", label: "automated routing" },
    { value: "26 min", label: "avg response time" },
  ],
};

// ─── Shared card styles ──────────────────────────────────────────────────────

const glassCard =
  "rounded-2xl border border-white/40 bg-white/80 backdrop-blur-xl shadow-sm";

const glassCardStrong =
  "rounded-2xl border border-white/50 bg-white/90 backdrop-blur-xl shadow-sm";

// ─── Arrow icon ──────────────────────────────────────────────────────────────

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      {direction === "left" ? (
        <path
          d="M10 12L6 8l4-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M6 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

// ─── Preview card ─────────────────────────────────────────────────────────────

type Preview = { id: string; title: string; description: string; href?: string };

function PreviewCard({
  preview,
  aspect,
  variant = "desktop",
}: {
  preview: Preview;
  aspect: string;
  variant?: "desktop" | "mobile";
}) {
  return (
    <div
      className={`relative overflow-hidden ${aspect} ${
        variant === "mobile"
          ? "rounded-4xl border border-slate-200 bg-slate-900/95 shadow-[0_18px_45px_rgba(15,23,42,0.55)]"
          : "rounded-2xl border border-slate-200 bg-slate-900/95 shadow-[0_18px_45px_rgba(15,23,42,0.5)]"
      }`}
    >
      {/* Device chrome */}
      {variant === "desktop" ? (
        <div className="relative z-10 flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/90" />
            <span className="h-2 w-2 rounded-full bg-amber-300/90" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
          </div>
          <span className="rounded-full bg-slate-800/80 px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-[0.18em] text-slate-300/80">
            Desktop view
          </span>
        </div>
      ) : (
        <div className="relative z-10 flex items-center justify-center px-4 pt-3 pb-1">
          <div className="h-1.5 w-16 rounded-full bg-slate-700/90" />
        </div>
      )}

      {/* Screen area */}
      <div className="relative z-0 mx-2 mb-2 flex h-[78%] items-stretch overflow-hidden rounded-xl bg-linear-to-br from-slate-800 via-slate-900 to-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(129,140,248,0.45),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.5),transparent_55%)] opacity-70" />
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.18em] text-slate-100/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {preview.id}
            </span>
            {preview.href && (
              <a
                href={preview.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-50/90 ring-1 ring-white/20 transition hover:bg-white/20"
              >
                Live demo
                <span aria-hidden>↗</span>
              </a>
            )}
          </div>
          <div className="mt-3">
            <h4 className="text-sm font-semibold text-white">{preview.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-200/85">
              {preview.description}
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.24em] text-slate-300/60">
            <span className="inline-flex h-1.5 w-8 items-center justify-center rounded-full bg-white/10">
              <span className="h-1 w-4 rounded-full bg-linear-to-r from-emerald-300 to-cyan-300" />
            </span>
            <span>Product screen</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

const SLIDE_COUNT = 3;

export default function CaseStudySlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const scrollRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([null, null, null]);
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [trackHeight, setTrackHeight] = useState<number | undefined>(undefined);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const slideW = el.clientWidth;
    setCanPrev(scrollLeft > 10);
    setCanNext(scrollLeft < scrollWidth - clientWidth - 10);
    const i = Math.round(scrollLeft / slideW);
    setIndex(Math.min(Math.max(i, 0), SLIDE_COUNT - 1));
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const goTo = (i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const left = i * el.clientWidth;
    el.scrollTo({ left, behavior: "smooth" });
  };

  useEffect(() => {
    const measure = () => {
      const h = slideRefs.current[index]?.scrollHeight;
      if (h) setTrackHeight(h);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  const step = (delta: number) => goTo(index + delta);

  return (
    <section id="case-study" ref={sectionRef} className="section py-20 md:py-28">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-12 md:mb-16"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-(--primary)" />
          <span className="text-xs font-semibold uppercase tracking-widest text-(--primary)">
            Featured Project
          </span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-(--foreground)">
              Case Study
            </h2>
            <p className="text-(--muted) text-base md:text-lg md:pb-1.5">
              Real results from a real project — from first click to closed deal.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 pb-1">
            {/* Pagination dots */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none ${
                    i === index
                      ? "w-6 bg-linear-to-r from-violet-600 to-purple-600"
                      : "w-1.5 bg-black/15 hover:bg-black/30"
                  }`}
                />
              ))}
            </div>
            {/* Arrows */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={!canPrev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-(--border) bg-white text-(--foreground) shadow-sm transition-colors hover:bg-(--bgsoft) disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={!canNext}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-(--border) bg-white text-(--foreground) shadow-sm transition-colors hover:bg-(--bgsoft) disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

    <div
      className="relative overflow-hidden rounded-3xl border border-(--border) bg-(--background) transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={trackHeight ? { height: trackHeight } : undefined}
    >
      {/* Slider track */}
      <div
        ref={scrollRef}
        className="case-study-slider-scroll scrollbar-thin flex items-start snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {/* Slide 1 – Project Story */}
        <article
          ref={(el) => { slideRefs.current[0] = el; }}
          className="w-full min-w-full shrink-0 snap-start snap-always px-4 py-8 md:px-8 md:py-10"
          aria-label="Slide 1: Project story"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-5xl rounded-2xl bg-white/80 backdrop-blur-xl border border-white/60 shadow-sm p-5 md:p-7"
          >
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--muted)">
                  {content.label}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-(--foreground) md:text-3xl">
                  {content.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-(--muted)">
                  {content.description}
                </p>
              </div>
              {content.liveUrl && (
                <a
                  href={content.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 self-start rounded-xl border border-(--border) bg-white px-4 py-2.5 text-sm font-medium text-(--foreground) shadow-sm transition-colors hover:bg-(--bgsoft)"
                >
                  View Live ↗
                </a>
              )}
            </div>

            {/* Metrics row */}
            <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {content.metrics.map((m) => (
                <div
                  key={m.label}
                  className={`${glassCardStrong} px-4 py-4 text-center relative overflow-hidden`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-(--primary)/4 via-transparent to-purple-500/5" />
                  <div className="relative z-10">
                  <p className="text-xl font-bold tabular-nums tracking-tight text-(--primary) md:text-2xl">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-widest text-(--muted)">
                    {m.label}
                  </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {/* Problem */}
              <div className={`${glassCard} p-5 md:p-6 border-l-4 border-l-amber-300/80`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-600">
                    Problem
                  </p>
                </div>
                <p className="text-[15px] leading-relaxed text-(--foreground)">
                  {content.problem}
                </p>
              </div>
              {/* Solution */}
              <div
                className="relative overflow-hidden rounded-2xl border border-indigo-200/70 bg-linear-to-br from-(--primary) to-purple-600 p-5 shadow-sm md:p-6"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_60%),radial-gradient(circle_at_bottom_right,rgba(250,204,21,0.18),transparent_55%)] opacity-80" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[32px_32px] opacity-40" />
                <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-200" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-indigo-200">
                    Solution
                  </p>
                </div>
                <p className="text-[15px] leading-relaxed text-white/90">
                  {content.solution}
                </p>
                </div>
              </div>
            </div>

            {/* Workflow */}
            <div className={`${glassCard} mt-4 p-5 md:p-6`}>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-(--muted)">
                Workflow
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {content.workflowSteps.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="rounded-full border border-(--border) bg-(--bgsoft) px-3 py-1.5 font-mono text-xs text-(--foreground) shadow-[0_6px_18px_rgba(15,23,42,0.04)]">
                      {step}
                    </span>
                    {i < content.workflowSteps.length - 1 && (
                      <span className="text-(--muted)" aria-hidden>
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Systems built + tags */}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-(--border) bg-(--bgsoft) p-5 md:p-6 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-violet-100/60 via-white to-sky-100/40 opacity-70" />
                <div className="relative z-10">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-(--muted)">
                  Systems built
                </p>
                <div className="flex flex-wrap gap-2">
                  {content.systemsBuilt.map((s, i) => {
                    const colors = [
                      "bg-violet-50 text-violet-700 ring-violet-200",
                      "bg-blue-50 text-blue-700 ring-blue-200",
                      "bg-orange-50 text-orange-700 ring-orange-200",
                      "bg-emerald-50 text-emerald-700 ring-emerald-200",
                      "bg-rose-50 text-rose-700 ring-rose-200",
                    ];
                    return (
                      <span
                        key={s}
                        className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${colors[i % colors.length]}`}
                      >
                        {s}
                      </span>
                    );
                  })}
                </div>
                </div>
              </div>
              <div className="rounded-2xl border border-(--border) bg-(--bgsoft) p-5 md:p-6 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-slate-50 via-white to-emerald-50/60 opacity-70" />
                <div className="relative z-10">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-(--muted)">
                  Tech stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {content.techTags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-(--foreground) ring-1 ring-(--border)"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                </div>
              </div>
            </div>
          </motion.div>
        </article>

        {/* Slide 2 – Product Previews */}
        <article
          ref={(el) => { slideRefs.current[1] = el; }}
          className="w-full min-w-full shrink-0 snap-start snap-always px-4 py-8 md:px-8 md:py-10"
          aria-label="Slide 2: Product previews"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-5xl"
          >
            <header className="mb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--muted)">
                Product showcase
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-(--foreground) md:text-3xl">
                Systems built
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] text-(--muted)">
                Preview cards for the platforms shipped—website, CRM, ROI tool,
                and mobile.
              </p>
            </header>

            {/* Layout: 2 sections on desktop — left (3 desktop), right (1 mobile) */}
            <div className="grid gap-5 md:grid-cols-2 md:items-center">
              {/* Left section – 3 desktop screenshots, same dimensions */}
              <div className="relative">
                <div className="pointer-events-none absolute inset-x-4 -top-6 -bottom-6 -z-10 rounded-[2.25rem] bg-linear-to-br from-violet-100/70 via-slate-50 to-sky-50/80 blur-xl" />

                <div className="flex flex-col gap-4">
                  {[content.previews[0], content.previews[1]].map((preview, i) => (
                    <motion.div
                      key={preview.id}
                      className={i === 0 ? "md:translate-x-1" : "md:-translate-x-1"}
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    >
                      <PreviewCard
                        preview={preview}
                        aspect="aspect-[16/10]"
                        variant="desktop"
                      />
                    </motion.div>
                  ))}
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <PreviewCard
                      preview={content.previews[2]}
                      aspect="aspect-[16/10]"
                      variant="desktop"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Right section – mobile app hero */}
              <div className="flex items-center justify-center md:justify-end">
                <motion.div
                  className="relative w-[70%] max-w-[220px] md:w-[80%]"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: 0.08 }}
                  whileHover={{ y: -6, rotate: -2 }}
                >
                  <div className="pointer-events-none absolute inset-6 -z-10 rounded-[2.75rem] bg-linear-to-br from-fuchsia-300/50 via-violet-300/50 to-sky-300/50 blur-2xl" />
                  <PreviewCard
                    preview={content.previews[3]}
                    aspect="aspect-[9/19]"
                    variant="mobile"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </article>

        {/* Slide 3 – Growth Engine */}
        <article
          ref={(el) => { slideRefs.current[2] = el; }}
          className="w-full min-w-full shrink-0 snap-start snap-always px-4 py-8 md:px-8 md:py-10"
          aria-label="Slide 3: Growth engine"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-2xl"
          >
            <header className="mb-6 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--muted)">
                Full digital growth system
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-(--foreground) md:text-2xl">
                Marketing & automation
              </h3>
              <p className="mt-1.5 text-sm text-(--muted)">
                Not just a website—a connected funnel from ads to closed deals.
              </p>
            </header>

            {/* Funnel */}
            <div className="flex flex-wrap justify-center items-center gap-2">
              {content.funnelSteps.map((funnelStep, i) => (
                <span key={funnelStep} className="flex items-center gap-2">
                  <span className="rounded-xl border border-(--border) bg-white px-4 py-2 text-sm font-medium text-(--foreground) shadow-sm">
                    {funnelStep}
                  </span>
                  {i < content.funnelSteps.length - 1 && (
                    <span className="text-(--muted)" aria-hidden>→</span>
                  )}
                </span>
              ))}
            </div>

            {/* Impact metrics */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {content.impactMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-(--border) bg-white px-4 py-4 text-center shadow-sm"
                >
                  <p className="text-xl font-bold tabular-nums tracking-tight text-(--primary) md:text-2xl">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-widest text-(--muted)">{m.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </article>
      </div>
    </div>
    </section>
  );
}
