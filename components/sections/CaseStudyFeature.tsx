"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

//  Types 

interface Metric {
  value: string;
  label: string;
  sub?: string;
}

interface PipelineStep {
  label: string;
  icon: string;
}

interface MediaItem {
  id: string;
  label: string;
  type: "desktop" | "mobile";
  accent: string;
  tags: string[];
  image?: string;
}

interface SiteItem {
  name: string;
  url: string;
  description: string;
  status: "live" | "soon";
  accent: string;
}

interface CaseStudy {
  id: string;
  label: string;
  index: string;
  published?: boolean;
  title: string;
  summary: string;
  liveUrl?: string;
  industry: string;
  duration: string;
  metrics?: Metric[];
  pipeline?: PipelineStep[];
  challenge?: string;
  solution?: string;
  stack: string[];
  stackGroups?: { title: string; items: string[] }[];
  media?: MediaItem[];
  sites?: SiteItem[];
}

//  Data 

// TODO: Add screenshots later — public/case-studies/{project}-{feature}.png
const caseStudies: CaseStudy[] = [
  {
    id: "real-estate-digital-platform",
    label: "Case Study",
    index: "01",
    title: "Real Estate Digital Platform",
    summary: "End-to-end growth system for a Dubai brokerage — from cold traffic to closed deal.",
    liveUrl: "https://altamimirealestate.com/",
    industry: "Real Estate · Dubai",
    duration: "8 weeks",
    metrics: [
      { value: "−89%", label: "Lead Response Speed", sub: "from 4h → under 2 min" },
      { value: "3×", label: "Agent Output", sub: "per agent / month" },
      { value: "99/100", label: "PageSpeed Score", sub: "from 34/100" },
    ],
    pipeline: [
      { label: "Meta Ads", icon: "📣" },
      { label: "Landing Page", icon: "🖥️" },
      { label: "Lead Capture", icon: "🎯" },
      { label: "CRM Route", icon: "🔀" },
      { label: "Agent Assigned", icon: "👤" },
      { label: "Deal Tracked", icon: "✅" },
    ],
    challenge:
      "The brokerage ran on a slow WordPress site scoring 34/100 on PageSpeed with zero SEO infrastructure. Leads arrived through 5 disconnected channels with no unified inbox — creating 4-hour routing delays. Agents spent 40% of their day on admin tasks instead of selling.",
    solution:
      "Built 5 products on Supabase: a Next.js listing site (99/100 PageSpeed), an investor ROI calculator, a real-time CRM with automated routing, a React Native agent app, and a lead automation layer connecting Meta Ads, WhatsApp API, and email.",
    stack: ["Next.js", "TypeScript", "React Native", "Expo", "Supabase", "PostgreSQL", "Node.js", "Vercel", "Tailwind CSS", "Framer Motion", "Recharts", "Meta Ads API", "WhatsApp Business API", "Resend", "Google Maps API", "Playwright"],
    media: [
      { id: "listing-site", label: "Listing Platform", type: "desktop", accent: "from-indigo-500 to-violet-600", tags: ["Next.js", "CMS", "SEO"], image: "/case-studies/altamimi-listing.png" },
      { id: "crm-dashboard", label: "CRM Dashboard", type: "desktop", accent: "from-sky-500 to-blue-600", tags: ["Lead Routing", "Pipeline", "Automation"], image: "/case-studies/altamimi-crm.png" },
      { id: "roi-calculator", label: "ROI Calculator", type: "desktop", accent: "from-emerald-500 to-teal-600", tags: ["Investor Tool", "Interactive", "Export"], image: "/case-studies/altamimi-roi.png" },
      { id: "mobile-app", label: "Agent Mobile App", type: "mobile", accent: "from-amber-500 to-orange-500", tags: ["React Native", "Push Alerts", "Offline"], image: "/case-studies/altamimi-mobile.png" },
    ],
  },
  {
    id: "heyyusuf",
    label: "Product",
    index: "02",
    title: "HeyYusuf — Arabic Learning App",
    summary: "My own mobile app for learning Arabic, with separate MSA, Gulf and Egyptian paths.",
    liveUrl: "https://heylanguages.com/heyyusuf",
    industry: "EdTech · Mobile App",
    duration: "Live on Android & iPhone",
    metrics: [
      { value: "3", label: "Arabic Paths", sub: "MSA · Gulf · Egyptian" },
      { value: "Live", label: "Android & iPhone", sub: "Google Play · App Store" },
      { value: "1 person", label: "Built End to End", sub: "product, design, code, curriculum" },
    ],
    pipeline: [
      { label: "Choose Path", icon: "🧭" },
      { label: "Vocabulary", icon: "📚" },
      { label: "Listening", icon: "🎧" },
      { label: "Pronunciation", icon: "🗣️" },
      { label: "Guided Conversation", icon: "💬" },
    ],
    challenge:
      "Most apps treat \"Arabic\" as one language. Beginners get mixed vocabulary and pronunciation from different dialects and can't tell why things change.",
    solution:
      "Designed and built a mobile app with three separate learning paths. Each path aligns its vocabulary, audio and guided conversations to one dialect, with simple early lessons that lead quickly to real conversations.",
    stack: ["React Native", "Expo", "Supabase", "Claude API", "ElevenLabs"],
    stackGroups: [
      { title: "Mobile App", items: ["React Native", "Expo", "Expo Router", "TypeScript", "NativeWind", "Reanimated", "Lottie"] },
      { title: "Backend", items: ["Supabase", "PostgreSQL"] },
      { title: "AI & Audio", items: ["Claude API", "ElevenLabs voices"] },
      { title: "Release", items: ["EAS Build", "Google Play", "App Store"] },
    ],
    media: [
      { id: "paths", label: "Path Selection", type: "mobile", accent: "from-emerald-500 to-teal-600", tags: ["MSA", "Gulf", "Egyptian"] },
      { id: "lesson", label: "Lessons", type: "desktop", accent: "from-indigo-500 to-violet-600", tags: ["Vocabulary", "Audio"] },
      { id: "conversation", label: "Guided Conversation", type: "desktop", accent: "from-amber-500 to-orange-500", tags: ["Dialogue", "Practice"] },
    ],
  },
  {
    id: "business-websites",
    label: "Websites",
    index: "03",
    title: "Business Websites",
    summary: "Fast, SEO-ready websites and web tools for Dubai businesses and brands.",
    industry: "Real Estate · Personal Brand · EdTech",
    duration: "Ongoing",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Supabase", "SEO"],
    sites: [
      { name: "Altamimi Real Estate", url: "https://altamimirealestate.com", description: "Property listing website for a Dubai brokerage.", status: "live", accent: "from-indigo-500 to-violet-600" },
      { name: "Altamimi ROI Calculator", url: "https://roi.altamimirealestate.com", description: "Investor tool for estimating Dubai property returns.", status: "live", accent: "from-emerald-500 to-teal-600" },
      { name: "Nada Ehlali", url: "https://nadaehlali.com", description: "Personal brand website for a Dubai-based founder.", status: "live", accent: "from-rose-500 to-pink-600" },
      { name: "HeyLanguages", url: "https://heylanguages.com", description: "Language-learning website and home of HeyYusuf.", status: "live", accent: "from-sky-500 to-blue-600" },
      { name: "Maison Nada", url: "https://maisonnada.com", description: "New website, launching soon.", status: "soon", accent: "from-amber-500 to-orange-500" },
    ],
  },
  {
    id: "marketing-analytics-growth-stack",
    published: false,
    label: "Case Study",
    index: "04",
    title: "Marketing Analytics Growth Stack",
    summary: "Full-funnel analytics setup that cut wasted ad spend by 40% in the first month.",
    industry: "Healthcare Marketing · Morocco",
    duration: "2 weeks",
    metrics: [
      { value: "40%", label: "Budget Saved", sub: "wasted media spend cut" },
      { value: "2×", label: "Qualified Calls", sub: "from same budget" },
      { value: "100%", label: "Data Clarity", sub: "from zero visibility" },
    ],
    pipeline: [
      { label: "Audit & Tag", icon: "🔍" },
      { label: "GA4 Setup", icon: "📡" },
      { label: "Events Map", icon: "🗺️" },
      { label: "Looker Build", icon: "📊" },
      { label: "Segments", icon: "🎯" },
      { label: "Weekly Report", icon: "📋" },
    ],
    challenge:
      "Marketing team was spending across Meta, Google, and SEO with no unified view. No conversion tracking, attribution was guesswork, and budget decisions were made on vanity metrics.",
    solution:
      "Built a complete analytics stack: GA4 + GTM with full event taxonomy, custom Looker Studio dashboard showing real cost-per-qualified-lead by channel, and automated weekly reporting.",
    stack: ["GA4", "GTM", "Looker Studio", "Meta Ads", "Google Ads", "BigQuery", "Search Console", "Meta Pixel", "Hotjar", "Segment", "Google Tag Assistant", "Data Studio"],
    media: [
      { id: "funnel-dashboard", label: "Funnel Dashboard", type: "desktop", accent: "from-emerald-500 to-green-600", tags: ["GA4", "Real-time", "KPIs"] },
      { id: "attribution-view", label: "Attribution Report", type: "desktop", accent: "from-blue-500 to-indigo-600", tags: ["Multi-touch", "Channels", "ROAS"] },
      { id: "event-flow", label: "Event Flow Map", type: "desktop", accent: "from-amber-500 to-yellow-500", tags: ["GTM", "Events", "Taxonomy"] },
      { id: "mobile-report", label: "Mobile Report View", type: "mobile", accent: "from-slate-500 to-slate-700", tags: ["Weekly", "Alerts", "Trends"] },
    ],
  },
];

//  Sub-components 

function MetricCard({ metric, delay }: { metric: Metric; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="relative flex flex-col justify-between rounded-2xl border border-(--border) bg-linear-to-br from-white to-slate-50/80 p-4 md:p-5 overflow-hidden group"
    >
      <div className="absolute inset-0 bg-linear-to-br from-(--primary)/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-(--muted) mb-3">
        {metric.label}
      </p>
      <div>
        <p className="text-2xl md:text-3xl font-bold tracking-tight text-(--primary) leading-none tabular-nums">
          {metric.value}
        </p>
        {metric.sub && (
          <p className="mt-1 text-[11px] text-(--muted) font-medium">{metric.sub}</p>
        )}
      </div>
    </motion.div>
  );
}

function PipelineCard({ steps, delay }: { steps: PipelineStep[]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="rounded-2xl border border-(--border) bg-(--bgsoft) p-4 md:p-5"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-(--muted) mb-3">
        System Flow
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <span key={step.label} className="flex items-center gap-1.5">
            <span className="flex items-center gap-1.5 rounded-full border border-(--border) bg-white px-3 py-1.5 text-[11px] font-medium text-(--foreground) shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
              <span className="text-xs leading-none" aria-hidden>{step.icon}</span>
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <span className="text-(--muted) text-sm select-none" aria-hidden>→</span>
            )}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ChallengeCard({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 md:p-5"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-600 mb-2">
        Challenge
      </p>
      <p className="text-sm leading-relaxed text-(--foreground)">{text}</p>
    </motion.div>
  );
}

function SolutionCard({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="rounded-2xl border border-(--primary)/20 bg-indigo-50/50 p-4 md:p-5"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-(--primary) mb-2">
        What I Built
      </p>
      <p className="text-sm leading-relaxed text-(--foreground)">{text}</p>
    </motion.div>
  );
}

function StackCard({ tags, groups, delay }: { tags: string[]; groups?: { title: string; items: string[] }[]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="rounded-2xl border border-(--border) bg-linear-to-br from-white to-slate-50/80 p-4 md:p-5 h-full"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-(--muted) mb-3">
        Stack & Tools
      </p>
      {groups ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="text-[11px] font-semibold text-(--primary) mb-2">{g.title}</p>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-(--border) bg-(--bgsoft) px-2.5 py-1 text-[11px] font-medium text-(--foreground)"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-(--border) bg-(--bgsoft) px-2.5 py-1 text-[11px] font-medium text-(--foreground)"
          >
            {t}
          </span>
        ))}
      </div>
      )}
    </motion.div>
  );
}

function ScreenCard({ item }: { item: MediaItem }) {
  const isDesktop = item.type === "desktop";
  return (
    <div
      className={`relative flex flex-col h-full overflow-hidden rounded-xl border border-slate-200 ${
        isDesktop
          ? "shadow-[0_8px_24px_rgba(15,23,42,0.18)]"
          : "shadow-[0_8px_24px_rgba(15,23,42,0.22)]"
      }`}
    >
      {/* Chrome bar */}
      {isDesktop ? (
        <div className="flex items-center justify-between px-3 py-2 bg-slate-950 border-b border-white/8 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[9px] font-mono uppercase tracking-[0.15em] text-slate-400/70">
            {item.label}
          </span>
        </div>
      ) : (
        <div className="flex justify-center px-4 py-2.5 bg-slate-950 border-b border-white/8 shrink-0">
          <div className="h-1.5 w-12 rounded-full bg-slate-700" />
        </div>
      )}
      {/* Screen — image or placeholder */}
      <div className="relative flex-1 overflow-hidden">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.label}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <>
            <div className={`absolute inset-0 bg-linear-to-br ${item.accent} opacity-45`} />
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60">
                {item.label}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function MediaGrid({ items, delay }: { items: MediaItem[]; delay: number }) {
  const desktopItems = items.filter((i) => i.type === "desktop");
  const mobileItem = items.find((i) => i.type === "mobile");
  const allItems = [...desktopItems, ...(mobileItem ? [mobileItem] : [])];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="rounded-2xl border border-(--border) bg-(--bgsoft) p-4 md:p-5 flex-1"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-(--muted) mb-3">
        What Was Built
      </p>
      {/* Scroll container — fade hint on mobile only */}
      <div className="relative">
        <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:overflow-x-visible">
          {/* Cards */}
          <div className="flex gap-2 md:gap-3 items-stretch h-44 md:h-52">
            {desktopItems.map((item) => (
              <div key={item.id} className="shrink-0 w-64 md:flex-1 md:w-auto h-full">
                <ScreenCard item={item} />
              </div>
            ))}
            {mobileItem && (
              <div className="shrink-0 w-28 md:w-32 h-full pr-4 md:pr-0">
                <ScreenCard item={mobileItem} />
              </div>
            )}
          </div>
          {/* Labels + tag pills — synced to card widths inside the same scroll container */}
          <div className="flex gap-2 md:gap-3 items-start mt-2">
            {allItems.map((item) => (
              <div
                key={item.id + "-label"}
                className={`shrink-0 flex flex-col items-center gap-1 ${
                  item.type === "desktop"
                    ? "w-64 md:flex-1 md:w-auto"
                    : "w-28 md:w-32 pr-4 md:pr-0"
                }`}
              >
                <span className="text-[10px] font-semibold text-(--foreground) text-center leading-tight">
                  {item.label}
                </span>
                <div className="flex flex-wrap justify-center gap-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-(--border) bg-white/60 px-1.5 py-0.5 text-[9px] font-medium text-(--muted)"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Right-edge fade — mobile only */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-(--bgsoft) to-transparent md:hidden"
        />
      </div>
      {/* Scroll hint label — mobile only */}
      <div className="flex items-center justify-end gap-1.5 mt-2 md:hidden">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden className="text-(--muted)">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-(--muted)/70">scroll</span>
      </div>
    </motion.div>
  );
}

function SitesGrid({ sites, delay }: { sites: SiteItem[]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="rounded-2xl border border-(--border) bg-(--bgsoft) p-4 md:p-5 flex-1"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-(--muted) mb-3">
        Websites
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sites.map((site) => {
          const host = site.url.replace(/^https?:\/\//, "");
          const live = site.status === "live";
          const Tag = live ? "a" : "div";
          return (
            <Tag
              key={site.url}
              {...(live ? { href: site.url, target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex flex-col overflow-hidden rounded-xl border border-(--border) bg-white shadow-sm transition-all duration-200 hover:border-(--primary)/40 hover:shadow-md"
            >
              <div className={`relative h-20 bg-linear-to-br ${site.accent} opacity-80`}>
                <span className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  live ? "bg-white/90 text-emerald-700" : "bg-white/90 text-amber-700"
                }`}>
                  {live ? "● Live" : "Coming soon"}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1 p-3">
                <span className="text-sm font-semibold text-(--foreground)">{site.name}</span>
                <span className="text-xs leading-relaxed text-(--muted)">{site.description}</span>
                <span className="mt-auto pt-2 font-mono text-[11px] text-(--primary)">
                  {host} {live && <span aria-hidden>↗</span>}
                </span>
              </div>
            </Tag>
          );
        })}
      </div>
    </motion.div>
  );
}

//  Slide variants 

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 48 : -48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -48 : 48, opacity: 0 }),
};

//  Slide content 

function CaseStudySlide({ study }: { study: CaseStudy }) {
  return (
    <div className="w-full space-y-3">
      {study.metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {study.metrics.map((m, i) => (
            <MetricCard key={m.label} metric={m} delay={i * 0.05} />
          ))}
        </div>
      )}

      {study.pipeline && <PipelineCard steps={study.pipeline} delay={0.15} />}

      {study.challenge && study.solution && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <ChallengeCard text={study.challenge} delay={0.2} />
          <SolutionCard text={study.solution} delay={0.25} />
        </div>
      )}

      {study.sites && <SitesGrid sites={study.sites} delay={0.1} />}

      <div className={`flex gap-3 ${study.stackGroups ? "flex-col" : "flex-col md:flex-row"}`}>
        <div className={study.media && !study.stackGroups ? "md:w-60 shrink-0" : "w-full"}>
          <StackCard tags={study.stack} groups={study.stackGroups} delay={0.3} />
        </div>
        {study.media && (
          <div className="flex-1 min-w-0">
            <MediaGrid items={study.media} delay={0.35} />
          </div>
        )}
      </div>
    </div>
  );
}

//  Nav button 

function NavBtn({
  direction,
  onClick,
  disabled,
  label,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex items-center justify-center w-9 h-9 rounded-full border border-(--border) bg-white shadow-sm text-(--foreground) transition-all duration-200 hover:border-(--primary)/40 hover:bg-(--primary) hover:text-white disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-(--foreground) disabled:hover:border-(--border)"
    >
      {direction === "prev" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

//  Main Section 

export default function CaseStudyFeature() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabNavRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [tabNavGone, setTabNavGone] = useState(false);
  const [sectionInView, setSectionInView] = useState(false);
  const published = caseStudies.filter((s) => s.published !== false);
  const total = published.length;
  const showStickyNav = tabNavGone && sectionInView;
  const study = published[index];

  const goTo = useCallback(
    (next: number) => {
      if (next === index) return;
      setDirection(next > index ? 1 : -1);
      setIndex(next);
    },
    [index]
  );

  const prev = () => goTo(Math.max(0, index - 1));
  const next = () => goTo(Math.min(total - 1, index + 1));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView =
        rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
      if (!inView) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Show sticky nav when tab nav is scrolled away AND the section is still visible
  useEffect(() => {
    const tabEl = tabNavRef.current;
    const sectionEl = sectionRef.current;
    if (!tabEl || !sectionEl) return;

    const tabObs = new IntersectionObserver(
      ([entry]) => setTabNavGone(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-64px 0px 0px 0px" }
    );
    const sectionObs = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    tabObs.observe(tabEl);
    sectionObs.observe(sectionEl);
    return () => { tabObs.disconnect(); sectionObs.disconnect(); };
  }, []);

  return (
    <>
    <section
      id="case-studies"
      ref={sectionRef}
      className="section py-20 md:py-28"
    >
      {/*  Section header  */}
      <div className="mb-6 md:mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-(--primary)" />
          <span className="text-xs font-semibold uppercase tracking-widest text-(--primary)">
            Case Studies
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-none text-(--foreground)">
          Systems That Drive
          <br />
          <span className="text-(--primary)">Real Results</span>
        </h2>
        <p className="mt-3 text-(--muted) text-base">
          Product + Growth teardowns. Architecture, outcomes, and what actually worked.
        </p>
      </div>

      {/*  Tab navigation  */}
      <div ref={tabNavRef} className="flex items-center gap-2 md:gap-3 mb-8 md:mb-10">
        <div className="flex flex-1 gap-2 md:gap-3" role="tablist" aria-label="Case study slides">
          {published.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.title}`}
              onClick={() => goTo(i)}
              className={`flex-1 flex flex-col items-start gap-1 px-3 py-3 md:px-4 md:py-3.5 rounded-xl border text-left transition-all duration-300 ${
                i === index
                  ? "border-(--primary) bg-(--primary) text-white shadow-md shadow-(--primary)/25"
                  : "border-(--border) bg-white text-(--foreground) hover:border-(--primary)/50 hover:bg-(--bgsoft) shadow-sm"
              }`}
            >
              <span className={`font-mono text-[10px] font-bold tracking-[0.2em] ${
                i === index ? "text-white/60" : "text-(--muted)"
              }`}>
                {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <span className={`hidden md:block text-sm font-semibold leading-snug line-clamp-1 ${
                i === index ? "text-white" : "text-(--foreground)"
              }`}>
                {s.title}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <NavBtn direction="prev" onClick={prev} disabled={index === 0} label="Previous case study" />
          <NavBtn direction="next" onClick={next} disabled={index === total - 1} label="Next case study" />
        </div>
      </div>

      {/*  Slide meta header  */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={study.id + "-header"}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
          className="mb-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-(--muted)">
                {study.label}
              </span>
              <span className="font-mono text-[11px] font-bold text-(--primary) tracking-widest">
                #{study.index}
              </span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-(--border)" />
            <h3 className="text-xl md:text-2xl font-bold text-(--foreground) tracking-tight">
              {study.title}
            </h3>
            <div className="hidden md:block h-4 w-px bg-(--border)" />
            <p className="text-sm text-(--muted)">{study.summary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--bgsoft) px-3 py-1 text-[11px] font-medium text-(--foreground)">
              <span className="text-xs" aria-hidden>🏢</span>
              {study.industry}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--bgsoft) px-3 py-1 text-[11px] font-medium text-(--foreground)">
              <span className="text-xs" aria-hidden>⏱</span>
              {study.duration}
            </span>
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-(--primary)/30 bg-(--primary)/8 px-3 py-1 text-[11px] font-semibold text-(--primary) transition-colors hover:bg-(--primary) hover:text-white"
              >
                View live project <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/*  Bento slide body  */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={study.id + "-body"}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
        >
          <CaseStudySlide study={study} />
        </motion.div>
      </AnimatePresence>
    </section>

    {/* Sticky bottom nav — mobile only, appears when top tab nav is out of view */}
    <AnimatePresence>
      {showStickyNav && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        >
          <div className="mx-4 mb-4 flex items-center gap-3 rounded-2xl border border-(--border) bg-white/90 backdrop-blur-md px-4 py-3 shadow-xl shadow-black/10">
            {/* Slide dots */}
            <div className="flex items-center gap-1.5 flex-1">
              {published.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === index
                      ? "w-5 h-2 bg-(--primary)"
                      : "w-2 h-2 bg-(--border)"
                  }`}
                />
              ))}
            </div>
            {/* Slide counter */}
            <span className="flex-1 font-mono text-xs font-bold text-center select-none">
              <span className="text-(--primary)">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-(--muted)"> / {String(total).padStart(2, "0")}</span>
            </span>
            {/* Prev / Next */}
            <div className="flex items-center gap-1.5 flex-1 justify-end">
              <NavBtn direction="prev" onClick={prev} disabled={index === 0} label="Previous case study" />
              <NavBtn direction="next" onClick={next} disabled={index === total - 1} label="Next case study" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
