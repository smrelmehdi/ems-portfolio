"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// --- Project data ---

const PROJECTS = [
  {
    id: "altamimi",
    num: "01",
    category: "Web Platform",
    title: "Altamimi Real Estate",
    tagline: "Luxury brokerage digital infrastructure",
    description:
      "Full platform rebuild with dynamic CMS, real-time lead routing, and automated SEO generation  took PageSpeed from 43 to 99/100 and cut lead response time from hours to minutes.",
    tech: ["Next.js", "Supabase", "Vercel", "Stripe"],
    image: "/altamimiwebsite.jpeg",
    link: "https://altamimirealestate.com",
    metrics: [
      { value: "99/100", label: "PageSpeed Score" },
      { value: "10x", label: "Faster Load" },
      { value: "80%", label: "Faster Leads" },
    ],
    comingSoon: false,
  },
  {
    id: "crm",
    num: "02",
    category: "Automation",
    title: "Real Estate CRM",
    tagline: "Lead routing & agent automation platform",
    description:
      "Automated lead routing with smart workflow chains built for a 40+ agent brokerage  cut response time from 4 hours to 26 minutes and tripled per-agent output.",
    tech: ["Next.js", "PostgreSQL", "Node.js"],
    image: "/crmwebsite.jpeg",
    link: "#",
    metrics: [
      { value: "45%", label: "Efficiency Gain" },
      { value: "3x", label: "Agent Output" },
    ],
    comingSoon: false,
  },
  {
    id: "roi",
    num: "03",
    category: "Interactive Tool",
    title: "Investor ROI Calculator",
    tagline: "Real-time return projection tool",
    description:
      "Interactive scenario modeling calculator with PDF export and integrated lead capture. Used by investors to evaluate real estate deals before committing.",
    tech: ["Next.js", "Supabase", "Recharts"],
    image: "/roiwebsite.jpeg",
    link: "#",
    metrics: [
      { value: "92%", label: "Engagement Rate" },
      { value: "3x", label: "Lead Conversion" },
    ],
    comingSoon: false,
  },
  {
    id: "ecommerce",
    num: "04",
    category: "E-Commerce + Mobile",
    title: "E-Commerce & Flutter App",
    tagline: "Full-stack web store with mobile companion",
    description:
      "End-to-end commerce platform paired with a Flutter mobile app  real-time inventory, order tracking, and push notifications across web and mobile.",
    tech: ["Next.js", "Flutter", "Supabase"],
    image: null,
    link: "#",
    metrics: [],
    comingSoon: true,
  },
  {
    id: "site1",
    num: "05",
    category: "Website",
    title: "Business Website #1",
    tagline: "Modern website for a growing business",
    description:
      "Conversion-focused website with a solid SEO foundation, integrated lead capture workflows, and lightning-fast performance from day one.",
    tech: ["Next.js", "Tailwind CSS"],
    image: null,
    link: "#",
    metrics: [],
    comingSoon: true,
  },
  {
    id: "site2",
    num: "06",
    category: "Website",
    title: "Business Website #2",
    tagline: "Modern website for a growing business",
    description:
      "Performance-first website built for discoverability and conversion  clean code, fast loads, and clear calls-to-action.",
    tech: ["Next.js", "Tailwind CSS"],
    image: null,
    link: "#",
    metrics: [],
    comingSoon: true,
  },
];

// --- Overlay ---

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ProjectsOverlay({ open, onClose }: Props) {
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(0);

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // Scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Reset to first slide on open
  useEffect(() => {
    if (open) {
      setCurrent(0);
      currentRef.current = 0;
      if (scrollRef.current) scrollRef.current.scrollLeft = 0;
    }
  }, [open]);

  const scrollToIndex = useCallback((i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(PROJECTS.length - 1, i));
      setCurrent(n);
      currentRef.current = n;
      scrollToIndex(n);
    },
    [scrollToIndex]
  );

  // Keyboard navigation
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowRight") goTo(currentRef.current + 1);
      if (e.key === "ArrowLeft") goTo(currentRef.current - 1);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose, goTo]);

  // Sync current index from manual scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      setCurrent(i);
      currentRef.current = i;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-[#07090d] flex flex-col"
        >
          {/* Header */}
          <div className="shrink-0 flex items-center justify-between px-5 md:px-10 h-14 border-b border-white/[0.06]">
            <div className="flex items-center gap-2.5">
              <div className="h-px w-5 bg-[var(--primary)]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-white/30">
                Projects
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => goTo(current - 1)}
                disabled={current === 0}
                aria-label="Previous project"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
              >
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                  <path d="M5.5 1.5L2.5 4.5l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="font-mono text-xs text-white/40 w-11 text-center tabular-nums select-none">
                {String(current + 1).padStart(2, "0")}
                <span className="text-white/15 mx-0.5">/</span>
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => goTo(current + 1)}
                disabled={current === PROJECTS.length - 1}
                aria-label="Next project"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
              >
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                  <path d="M3.5 1.5L6.5 4.5l-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-[10px] font-mono text-white/15">
                arrows to navigate  Esc close
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex items-center justify-center w-7 h-7 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="shrink-0 h-px bg-white/[0.04] relative">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[var(--primary)]"
              animate={{ width: `${((current + 1) / PROJECTS.length) * 100}%` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>

          {/* Horizontal scroll container */}
          <div
            ref={scrollRef}
            className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {PROJECTS.map((project, i) => (
              <div
                key={project.id}
                className="flex-shrink-0 snap-start overflow-y-auto md:overflow-hidden p-4 md:p-6"
                style={{ width: "100%", minWidth: "100%" }}
              >
                <ProjectSlide project={project} active={current === i} />
              </div>
            ))}
          </div>

          {/* Dot navigation */}
          <div className="shrink-0 flex items-center justify-center gap-1.5 py-3 border-t border-white/[0.05]">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                aria-label={`Go to project ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-5 h-1.5 bg-[var(--primary)]"
                    : "w-1.5 h-1.5 bg-white/15 hover:bg-white/35"
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// --- Slide ---

type Project = (typeof PROJECTS)[0];

function ProjectSlide({ project, active }: { project: Project; active: boolean }) {
  const hasMetrics = project.metrics.length > 0;

  return (
    <div className="min-h-full md:h-full grid grid-cols-1 md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] gap-3 md:gap-4">

      {/* Left: full-height preview */}
      <div className="relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] min-h-[260px] md:min-h-0">
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 55vw"
              priority={active}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-950/40 to-purple-950/40">
            <span className="text-[clamp(80px,12vw,160px)] font-black leading-none select-none text-white/[0.04]">
              {project.num}
            </span>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/60">
            {project.category}
          </span>
        </div>

        {project.comingSoon && (
          <div className="absolute inset-0 flex items-end justify-center pb-7">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 border border-white/12 rounded-full px-5 py-2.5 bg-black/40 backdrop-blur-sm">
              Coming Soon
            </span>
          </div>
        )}
      </div>

      {/* Right: info cards */}
      <div className="flex flex-col gap-3 md:h-full">

        {/* Title + description card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.32, delay: 0.05, ease: "easeOut" }}
          className={`flex-1 min-h-0 rounded-2xl bg-white/[0.04] border border-white/[0.07] p-5 md:p-6 flex flex-col justify-between overflow-hidden ${
            project.comingSoon ? "opacity-60" : ""
          }`}
        >
          <div className="flex items-start justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--primary)]">
              {project.category}
            </span>
            <span className="text-[64px] font-black leading-none text-white/[0.06] select-none -mt-3 -mr-1 shrink-0">
              {project.num}
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center py-2">
            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-1.5">
              {project.title}
            </h3>
            <p className="text-sm text-white/45 mb-3 leading-snug">{project.tagline}</p>
            <p className="text-xs text-white/28 leading-relaxed line-clamp-4">{project.description}</p>
          </div>

          <div>
            {project.link !== "#" && !project.comingSoon ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] hover:text-white transition-colors group"
              >
                View Live
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="group-hover:translate-x-px group-hover:-translate-y-px transition-transform"
                >
                  <path d="M1 9L9 1M9 1H3.5M9 1v5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ) : project.comingSoon ? (
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/20 border border-white/10 rounded-full px-3 py-1.5">
                Coming Soon
              </span>
            ) : null}
          </div>
        </motion.div>

        {/* Metric cards (one per metric) */}
        {hasMetrics && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.32, delay: 0.13, ease: "easeOut" }}
            className="shrink-0 flex gap-3"
          >
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="flex-1 rounded-2xl bg-white/[0.04] border border-white/[0.07] p-4 flex flex-col justify-between min-h-[90px]"
              >
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/25 leading-tight">
                  {m.label}
                </span>
                <span className="text-2xl lg:text-3xl font-black text-white leading-none mt-1">
                  {m.value}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tech stack card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{
            duration: 0.32,
            delay: hasMetrics ? 0.21 : 0.13,
            ease: "easeOut",
          }}
          className={`shrink-0 rounded-2xl bg-white/[0.04] border border-white/[0.07] p-4 flex flex-col gap-2.5 min-h-[72px] ${
            project.comingSoon ? "opacity-40" : ""
          }`}
        >
          <span className="text-[9px] font-bold uppercase tracking-widest text-white/25">
            Stack
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] font-medium text-white/50 bg-white/[0.07] rounded-full px-2.5 py-1"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
