"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState, MouseEvent } from "react";
import ProjectsOverlay from "./ProjectsOverlay";

// ─── Project data ─────────────────────────────────────────────────────────────

const altamimi = {
  num: "01",
  category: "WEB PLATFORM",
  title: "Altamimi Real Estate",
  tagline: "Luxury brokerage digital infrastructure",
  problem: "Legacy system slowed lead processing by 60%.",
  solution: "Dynamic CMS, real-time routing & automated SEO generation.",
  tech: ["Next.js", "Supabase", "Vercel", "Tailwind"],
  metrics: [
    { value: 10, suffix: "×", label: "Page Speed" },
    { value: 80, suffix: "%", label: "Faster Leads" },
    { value: 300, suffix: "+", label: "SEO Pages" },
  ],
  image: "/case-studies/altamimi-listing.png",
  link: "https://altamimirealestate.com",
  domain: "altamimirealestate.com",
};

const crm = {
  num: "02",
  category: "AUTOMATION",
  title: "Real Estate CRM",
  tagline: "Lead routing & agent automation platform",
  problem: "Manual data entry reduced agent productivity.",
  solution: "Automated lead routing with smart workflow chains.",
  tech: ["Next.js", "Postgres", "Node.js", "Vercel"],
  metrics: [
    { value: 45, suffix: "%", label: "Efficiency Gain" },
    { value: 3, suffix: "×", label: "Agent Output" },
  ],
  image: "/case-studies/altamimi-crm.png",
  link: "#",
  domain: "crm.internal",
};

const roi = {
  num: "03",
  category: "INTERACTIVE TOOL",
  title: "Investor ROI Calculator",
  tagline: "Real-time return projection tool",
  problem: "Complex ROI calculations confused potential investors.",
  solution: "Interactive calculator with scenario modeling & export.",
  tech: ["Next.js", "Supabase", "Recharts"],
  metrics: [
    { value: 92, suffix: "%", label: "User Engagement" },
    { value: 3, suffix: "×", label: "Lead Conversion" },
  ],
  image: "/case-studies/altamimi-roi.png",
  link: "https://roi.altamimirealestate.com",
  domain: "roi.altamimirealestate.com",
};

// ─── Animation variants ───────────────────────────────────────────────────────

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

// ─── CountUp ──────────────────────────────────────────────────────────────────

function CountUp({ to, suffix, trigger }: { to: number; suffix: string; trigger: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const ctrl = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return ctrl.stop;
  }, [trigger, to]);

  return <>{val}{suffix}</>;
}

// ─── TiltCard ─────────────────────────────────────────────────────────────────

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 30 });
  const sy = useSpring(my, { stiffness: 300, damping: 30 });
  const rx = useTransform(sy, [-0.5, 0.5], ["6deg", "-6deg"]);
  const ry = useTransform(sx, [-0.5, 0.5], ["-6deg", "6deg"]);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Site Preview Card ────────────────────────────────────────────────────────

function SitePreviewCard({ image, link, domain }: { image: string; link: string; domain: string }) {
  return (
    <div className="relative h-full rounded-3xl bg-white/60 backdrop-blur-xl border border-white/30 overflow-hidden shadow-sm flex flex-col min-h-[100px] group">
      {/* browser chrome bar */}
      <div className="shrink-0 flex items-center gap-1.5 px-3 py-2 bg-white/80 border-b border-black/5">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-yellow-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />
        <span className="ml-2 flex-1 rounded bg-black/5 px-2 py-0.5 text-[8px] text-[var(--muted)] font-medium truncate">
          {domain}
        </span>
      </div>
      {/* screenshot */}
      <div className="relative flex-1 overflow-hidden">
        <Image
          src={image}
          alt={domain}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="220px"
        />
        {/* overlay with visit link */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center"
        >
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[var(--foreground)] shadow-lg">
            Visit Site ↗
          </span>
        </a>
      </div>
    </div>
  );
}

// ─── Search Console Card ─────────────────────────────────────────────────────

const chartPoints = [4, 6, 5, 9, 8, 13, 12, 17, 16, 22, 21, 28];
const clickPoints  = [1, 2, 1, 3, 3,  5,  5,  8,  7, 11, 10, 14];

function sparkPath(pts: number[], w: number, h: number, max: number) {
  return pts
    .map((v, i) => {
      const x = (i / (pts.length - 1)) * w;
      const y = h - (v / max) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function SearchConsoleCard({ link, domain, trigger }: { link: string; domain: string; trigger: boolean }) {
  const W = 280; const H = 90; const MAX = 30;
  const impPath = sparkPath(chartPoints, W, H, MAX);
  const clkPath = sparkPath(clickPoints, W, H, MAX);

  const keywords = [
    { kw: "luxury apartments dubai",    pos: 3,  delta: +11 },
    { kw: "dubai real estate broker",   pos: 1,  delta: +18 },
    { kw: "buy property dubai 2025",    pos: 5,  delta: +9  },
    { kw: "altamimi real estate",       pos: 1,  delta: +24 },
  ];

  return (
    <div className="relative h-full rounded-3xl bg-white border border-[var(--border)] p-5 flex flex-col overflow-hidden shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 48 48" className="shrink-0">
            <path fill="#4285F4" d="M44 24c0-1.5-.1-3-.4-4.5H24v8.5h11.3c-.5 2.7-2 5-4.3 6.5v5.4h6.9C41.5 36 44 30.4 44 24z"/>
            <path fill="#34A853" d="M24 44c5.8 0 10.6-1.9 14.2-5.1l-6.9-5.4c-1.9 1.3-4.4 2-7.3 2-5.6 0-10.4-3.8-12.1-8.9H5v5.6C8.5 39.9 15.8 44 24 44z"/>
            <path fill="#FBBC05" d="M11.9 26.6c-.4-1.3-.7-2.7-.7-4.1s.2-2.8.7-4.1V12.8H5C3.4 15.9 2.5 19.3 2.5 23s.9 7.1 2.5 10.2l6.9-6.6z"/>
            <path fill="#EA4335" d="M24 9.5c3.1 0 5.9 1.1 8.1 3.2l6.1-6.1C34.6 3.2 29.7 1 24 1 15.8 1 8.5 5.1 5 12.8l6.9 5.6C13.6 13.3 18.4 9.5 24 9.5z"/>
          </svg>
          <span className="text-[11px] font-bold text-[var(--foreground)]">Search Console</span>
        </div>
        <div className="flex items-center gap-2 text-[9px] text-[var(--muted)] font-medium">
          <span className="bg-gray-100 rounded px-1.5 py-0.5">Last 3 months</span>
        </div>
      </div>

      {/* Summary stats */}
      <div className="flex gap-4 mb-3 mt-2">
        <div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
            <span className="text-[9px] text-[var(--muted)] font-medium uppercase tracking-wide">Impressions</span>
          </div>
          <div className="text-xl font-black text-[var(--foreground)] leading-tight">
            <CountUp to={28} suffix="K" trigger={trigger} />
          </div>
          <div className="text-[9px] text-emerald-500 font-bold">↑ 6×</div>
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="text-[9px] text-[var(--muted)] font-medium uppercase tracking-wide">Clicks</span>
          </div>
          <div className="text-xl font-black text-[var(--foreground)] leading-tight">
            <CountUp to={14} suffix="K" trigger={trigger} />
          </div>
          <div className="text-[9px] text-emerald-500 font-bold">↑ 14×</div>
        </div>
        <div className="ml-auto text-right">
          <div className="text-[9px] text-[var(--muted)] font-medium uppercase tracking-wide">Avg CTR</div>
          <div className="text-xl font-black text-[var(--foreground)] leading-tight">49<span className="text-sm font-bold">%</span></div>
          <div className="text-[9px] text-emerald-500 font-bold">↑ from 8%</div>
        </div>
      </div>

      {/* Animated sparkline chart */}
      <div className="relative rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden mb-3" style={{ height: H + 16 }}>
        <svg width="100%" height={H + 16} viewBox={`0 0 ${W} ${H + 16}`} preserveAspectRatio="none" className="absolute inset-0">
          {/* grid lines */}
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" y1={8 + H * (1 - f)} x2={W} y2={8 + H * (1 - f)}
              stroke="#e5e7eb" strokeWidth="1" />
          ))}
          {/* impressions fill */}
          <motion.path
            d={`${impPath.replace("M", "M").split(" ").map((seg, i, arr) => seg).join(" ")} L${W},${H + 8} L0,${H + 8} Z`}
            fill="rgba(99,102,241,0.08)"
            transform="translate(0,8)"
            initial={{ opacity: 0 }}
            animate={trigger ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          />
          {/* impressions line */}
          <motion.path
            d={impPath}
            fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            transform="translate(0,8)"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={trigger ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}
          />
          {/* clicks line */}
          <motion.path
            d={clkPath}
            fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            transform="translate(0,8)"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={trigger ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.5 }}
          />
        </svg>
        {/* month labels */}
        <div className="absolute bottom-1 left-0 right-0 flex justify-between px-2">
          {["Oct","Nov","Dec","Jan","Feb","Mar"].map((m) => (
            <span key={m} className="text-[7px] text-gray-400 font-medium">{m}</span>
          ))}
        </div>
      </div>

      {/* Keyword rankings */}
      <div className="flex-1 space-y-1.5">
        <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted)] mb-2">Top Keyword Rankings</p>
        {keywords.map(({ kw, pos, delta }, i) => (
          <motion.div
            key={kw}
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -8 }}
            animate={trigger ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
          >
            <span className={`shrink-0 w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-black ${pos <= 3 ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>
              #{pos}
            </span>
            <span className="flex-1 text-[10px] text-[var(--foreground)] truncate">{kw}</span>
            <span className="shrink-0 text-[9px] font-bold text-emerald-500">+{delta}</span>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 text-center text-[11px] font-semibold text-[var(--foreground)] hover:underline"
      >
        Visit {domain} ↗
      </a>
    </div>
  );
}

// ─── PSI Ring ────────────────────────────────────────────────────────────────

function PSIRing({ label, value, color, trigger }: { label: string; value: number; color: string; trigger: boolean }) {
  const r = 15;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="relative w-9 h-9">
        <svg width="36" height="36" viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
          <circle cx="18" cy="18" r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
          <motion.circle
            cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={trigger ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">
          {value}
        </span>
      </div>
      <span className="text-[7px] font-semibold uppercase tracking-wide opacity-60">{label}</span>
    </div>
  );
}

// ─── Result Panels ────────────────────────────────────────────────────────────

function AltamimiResultPanel({ trigger }: { trigger: boolean }) {
  return (
    <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3">
      <p className="text-[7px] font-bold uppercase tracking-widest opacity-60 mb-2.5 text-center">PageSpeed</p>
      <div className="grid grid-cols-2 gap-2">
        <PSIRing label="Perf" value={99} color="#4ade80" trigger={trigger} />
        <PSIRing label="SEO" value={100} color="#4ade80" trigger={trigger} />
        <PSIRing label="A11y" value={99} color="#4ade80" trigger={trigger} />
        <PSIRing label="BP" value={100} color="#4ade80" trigger={trigger} />
      </div>
    </div>
  );
}

function CRMResultPanel({ trigger }: { trigger: boolean }) {
  return (
    <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 min-w-[96px]">
      <p className="text-[7px] font-bold uppercase tracking-widest opacity-60 mb-2.5">Response Time</p>
      <div className="space-y-2.5">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[8px] opacity-60">Before</span>
            <span className="text-[8px] font-bold opacity-80">4 hrs</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/15">
            <div className="h-full w-full rounded-full bg-red-300/60" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[8px] opacity-60">After</span>
            <span className="text-[8px] font-bold opacity-80">26 min</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full bg-emerald-300"
              initial={{ width: 0 }}
              animate={trigger ? { width: "11%" } : {}}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            />
          </div>
        </div>
        <div className="pt-1.5 text-center border-t border-white/10">
          <span className="text-xl font-black leading-none">−89%</span>
          <p className="text-[7px] opacity-60 mt-0.5 uppercase tracking-wide">time saved</p>
        </div>
      </div>
    </div>
  );
}

function ROIResultPanel({ trigger }: { trigger: boolean }) {
  const bars = [
    { label: "Engaged", pct: 92, display: "92%", color: "bg-yellow-200" },
    { label: "Converted", pct: 75, display: "3×", color: "bg-orange-200" },
    { label: "Session", pct: 68, display: "4:32", color: "bg-amber-300" },
  ];
  return (
    <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 min-w-[96px]">
      <p className="text-[7px] font-bold uppercase tracking-widest opacity-60 mb-2.5">User Signals</p>
      <div className="space-y-2">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex justify-between mb-1">
              <span className="text-[8px] opacity-60">{b.label}</span>
              <span className="text-[8px] font-bold opacity-80">{b.display}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/15">
              <motion.div
                className={`h-full rounded-full ${b.color}`}
                initial={{ width: 0 }}
                animate={trigger ? { width: `${b.pct}%` } : {}}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Shared grid-dot background ───────────────────────────────────────────────

const gridBg = "bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]";

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function CaseStudies() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [overlayOpen, setOverlayOpen] = useState(false);

  return (
    <>
    <ProjectsOverlay open={overlayOpen} onClose={() => setOverlayOpen(false)} />
    <section id="work" ref={ref} className="section py-20 md:py-28">

      {/* ── Section header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
        className="mb-12 md:mb-16"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-[var(--primary)]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
              Selected Work
            </span>
          </div>
          <button
            onClick={() => setOverlayOpen(true)}
            className="group relative flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/5 px-4 py-1.5 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">View all projects</span>
            <span className="relative z-10 flex items-center justify-center w-4 h-4 rounded-full bg-[var(--primary)]/15 group-hover:bg-white/20 transition-all duration-300 group-hover:translate-x-0.5">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="transition-transform duration-300 group-hover:translate-x-px">
                <path d="M1 4h6M4.5 1.5L7 4l-2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[var(--foreground)]">
            Case Studies
          </h2>
          <p className="text-[var(--muted)] text-base md:text-lg md:pb-1.5">
            Real problems. Engineered solutions. Measurable results.
          </p>
        </div>
      </motion.div>

      {/* ── Bento Grid ─────────────────────────────────────────────────────── */}
      {/*
        Layout (4-col, auto-rows-200px):
          Row 1–2: [Altamimi col-2 row-2] [M0] [M1]
                                          [M2] [Tech]
          Row 3–4: [CRM col-2 row-2]  [ROI col-2 row-2]
          Row 5:   [CTA col-4]
      */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[200px]"
      >

        {/* ═══ ALTAMIMI FEATURE CARD (col-2, row-2) ═══ */}
        <motion.div variants={item} className="md:col-span-2 md:row-span-2 min-h-[520px] md:min-h-0">
          <TiltCard className="h-full">
            <div className={`relative h-full rounded-3xl bg-gradient-to-br from-[var(--primary)] to-purple-700 p-5 md:p-7 flex flex-col justify-between text-white overflow-hidden group`}>
              <div className={`absolute inset-0 ${gridBg}`} />
              <div className="absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-yellow-300/15 blur-3xl" />
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/8 blur-2xl" />

              {/* badge + number */}
              <div className="relative z-10 flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-300" />
                  {altamimi.category}
                </span>
                <span className="text-6xl font-black leading-none opacity-10 select-none">
                  {altamimi.num}
                </span>
              </div>

              {/* centrepiece stat */}
              <div className="relative z-10 flex items-center gap-3">
                <div>
                  <div className="text-2xl md:text-4xl font-black leading-none tracking-tight">
                    <CountUp to={99} suffix="" trigger={inView} />
                    <span className="text-yellow-300">/100</span>
                  </div>
                  <p className="text-[9px] opacity-60 mt-0.5 uppercase tracking-widest font-semibold">PageSpeed score</p>
                </div>
                <div className="h-6 w-px bg-white/20" />
                <div>
                  <div className="text-2xl md:text-4xl font-black leading-none tracking-tight">10<span className="text-yellow-300">×</span></div>
                  <p className="text-[9px] opacity-60 mt-0.5 uppercase tracking-widest font-semibold">faster load time</p>
                </div>
              </div>

              {/* title + details */}
              <div className="relative z-10 flex flex-col md:flex-row md:items-end gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-[28px] font-bold leading-tight">
                    {altamimi.title}
                  </h3>
                  <p className="mt-0.5 text-xs md:text-sm opacity-75">{altamimi.tagline}</p>

                  <div className="mt-2 md:mt-4 space-y-1.5 md:space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="mt-px shrink-0 rounded bg-red-400/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-200">
                        Problem
                      </span>
                      <p className="text-[11px] md:text-xs opacity-80 leading-relaxed">{altamimi.problem}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-px shrink-0 rounded bg-emerald-400/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-200">
                        Solution
                      </span>
                      <p className="text-[11px] md:text-xs opacity-80 leading-relaxed">{altamimi.solution}</p>
                    </div>
                  </div>

                  <div className="mt-2 md:mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {altamimi.tech.map((t) => (
                        <span key={t} className="rounded-full bg-white/15 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={altamimi.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 ml-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors px-3 py-1 text-[10px] font-bold tracking-wide"
                    >
                      View Live ↗
                    </a>
                  </div>
                </div>

                <AltamimiResultPanel trigger={inView} />
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* ═══ SEARCH CONSOLE CARD (col-2, row-2) ═══ */}
        <motion.div variants={item} className="md:col-span-2 md:row-span-2 min-h-[340px] md:min-h-0">
          <SearchConsoleCard link={altamimi.link} domain={altamimi.domain} trigger={inView} />
        </motion.div>

        {/* ═══ CRM CARD (col-2, row-2) ═══ */}
        <motion.div variants={item} className="md:col-span-2 md:row-span-2 min-h-[520px] md:min-h-0">
          <TiltCard className="h-full">
            <div className="relative h-full rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-5 md:p-7 flex flex-col justify-between text-white overflow-hidden group">
              <div className={`absolute inset-0 ${gridBg}`} />
              <div className="absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />

              <div className="relative z-10 flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
                  {crm.category}
                </span>
                <span className="text-6xl font-black leading-none opacity-10 select-none">{crm.num}</span>
              </div>

              {/* centrepiece stat */}
              <div className="relative z-10 flex items-center gap-3">
                <div>
                  <div className="text-2xl md:text-4xl font-black leading-none tracking-tight">
                    −<CountUp to={89} suffix="%" trigger={inView} />
                  </div>
                  <p className="text-[9px] opacity-60 mt-0.5 uppercase tracking-widest font-semibold">response time</p>
                </div>
                <div className="h-6 w-px bg-white/20" />
                <div>
                  <div className="text-2xl md:text-4xl font-black leading-none tracking-tight">45<span className="text-emerald-200">%</span></div>
                  <p className="text-[9px] opacity-60 mt-0.5 uppercase tracking-widest font-semibold">efficiency gain</p>
                </div>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-end gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-[28px] font-bold leading-tight">{crm.title}</h3>
                  <p className="mt-0.5 text-xs md:text-sm opacity-75">{crm.tagline}</p>

                  <div className="mt-2 md:mt-4 space-y-1.5 md:space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="mt-px shrink-0 rounded bg-red-400/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-200">
                        Problem
                      </span>
                      <p className="text-[11px] md:text-xs opacity-80 leading-relaxed">{crm.problem}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-px shrink-0 rounded bg-emerald-300/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-100">
                        Solution
                      </span>
                      <p className="text-[11px] md:text-xs opacity-80 leading-relaxed">{crm.solution}</p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {crm.metrics.map((m, i) => (
                      <div key={i} className="rounded-2xl bg-white/15 backdrop-blur-sm px-3 py-2.5">
                        <div className="text-xl font-black leading-none">
                          <CountUp to={m.value} suffix={m.suffix} trigger={inView} />
                        </div>
                        <div className="mt-0.5 text-[10px] opacity-70 uppercase tracking-wide">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 md:mt-3 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {crm.tech.map((t) => (
                        <span key={t} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={crm.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 ml-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors px-3 py-1 text-[10px] font-bold tracking-wide"
                    >
                      View Live ↗
                    </a>
                  </div>
                </div>

                <CRMResultPanel trigger={inView} />
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* ═══ ROI CARD (col-2, row-2) ═══ */}
        <motion.div variants={item} className="md:col-span-2 md:row-span-2 min-h-[520px] md:min-h-0">
          <TiltCard className="h-full">
            <div className="relative h-full rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 p-5 md:p-7 flex flex-col justify-between text-white overflow-hidden group">
              <div className={`absolute inset-0 ${gridBg}`} />
              <div className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-yellow-200/30 blur-3xl" />

              <div className="relative z-10 flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-200" />
                  {roi.category}
                </span>
                <span className="text-6xl font-black leading-none opacity-10 select-none">{roi.num}</span>
              </div>

              {/* centrepiece stat */}
              <div className="relative z-10 flex items-center gap-3">
                <div>
                  <div className="text-2xl md:text-4xl font-black leading-none tracking-tight">
                    <CountUp to={92} suffix="%" trigger={inView} />
                  </div>
                  <p className="text-[9px] opacity-60 mt-0.5 uppercase tracking-widest font-semibold">user engagement</p>
                </div>
                <div className="h-6 w-px bg-white/20" />
                <div>
                  <div className="text-2xl md:text-4xl font-black leading-none tracking-tight">3<span className="text-yellow-200">×</span></div>
                  <p className="text-[9px] opacity-60 mt-0.5 uppercase tracking-widest font-semibold">lead conversion</p>
                </div>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-end gap-3 md:gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-[28px] font-bold leading-tight">{roi.title}</h3>
                  <p className="mt-0.5 text-xs md:text-sm opacity-75">{roi.tagline}</p>

                  <div className="mt-2 md:mt-4 space-y-1.5 md:space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="mt-px shrink-0 rounded bg-red-400/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-200">
                        Problem
                      </span>
                      <p className="text-[11px] md:text-xs opacity-80 leading-relaxed">{roi.problem}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-px shrink-0 rounded bg-amber-200/30 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-100">
                        Solution
                      </span>
                      <p className="text-[11px] md:text-xs opacity-80 leading-relaxed">{roi.solution}</p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {roi.metrics.map((m, i) => (
                      <div key={i} className="rounded-2xl bg-white/15 backdrop-blur-sm px-3 py-2.5">
                        <div className="text-xl font-black leading-none">
                          <CountUp to={m.value} suffix={m.suffix} trigger={inView} />
                        </div>
                        <div className="mt-0.5 text-[10px] opacity-70 uppercase tracking-wide">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 md:mt-3 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {roi.tech.map((t) => (
                        <span key={t} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={roi.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 ml-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors px-3 py-1 text-[10px] font-bold tracking-wide"
                    >
                      View Live ↗
                    </a>
                  </div>
                </div>

                <ROIResultPanel trigger={inView} />
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* ═══ CTA FULL-WIDTH CARD (col-4) ═══ */}
        <motion.div
          variants={item}
          className="md:col-span-4 md:row-span-1 min-h-[120px] md:min-h-0"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <div className="relative h-full rounded-3xl bg-gradient-to-br from-[var(--primary)] to-purple-700 p-6 md:px-10 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden group cursor-pointer">
            <div className={`absolute inset-0 ${gridBg}`} />
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-yellow-300/15 blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-bold">
                Ready to Build Your Next System?
              </h3>
              <p className="text-sm opacity-80 mt-1">
                Let's engineer something that drives real growth.
              </p>
            </div>
            <a
              href="#contact"
              className="relative z-10 shrink-0 rounded-xl bg-white text-[var(--primary)] px-6 py-3 text-sm font-semibold hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              Let's Talk →
            </a>
          </div>
        </motion.div>

      </motion.div>
    </section>
    </>
  );
}