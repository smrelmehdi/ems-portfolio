"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import InteractiveCard from "./InteractiveCard";
import AnimatedMetric from "./AnimatedMetric";
import LiveClock from "./LiveClock";
import SkillPill from "./SkillPill";
import ClientSatisfactionMetric from "./ClientSatisfactionMetric";
import dynamic from "next/dynamic";
const MarketingMetrics = dynamic(() => import("./MarketingMetrics"), { ssr: false });
const TerminalEasterEgg = dynamic(() => import("./TerminalEasterEgg"), { ssr: false });

function ProjectsCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const displayValue = useMotionValue(0);

  useEffect(() => {
    if (isInView) motionValue.set(4.9);
  }, [isInView, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      displayValue.set(Math.round(latest));
    });
  }, [springValue, displayValue]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center gap-2 h-full"
    >
      {/* Photo */}
      <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-(--primary)/40 ring-offset-2 ring-offset-transparent shrink-0">
        <Image
          src="/mehdi.jpg"
          alt="Mehdi"
          fill
          priority
          className="object-cover object-top"
          sizes="56px"
        />
      </div>
      {/* Rating */}
      <div className="flex flex-col items-center gap-0.5">
        <div className="text-3xl font-bold text-(--foreground) leading-none tabular-nums">
          4.9<span className="text-yellow-400 text-2xl">★</span>
        </div>
        <div className="text-xs text-(--muted) text-center">Avg Rating</div>
      </div>
      {/* Positioning */}
      <div className="flex items-center gap-1.5 mt-1">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-(--primary)" />
        <span className="text-[11px] font-semibold text-(--primary) tracking-wide">Growth Partner</span>
      </div>
    </div>
  );
}

const skills = [
  { name: "Frontend Systems", icon: "⚛️", level: 95 },
  { name: "Next.js", icon: "▲", level: 90 },
  { name: "Databases", icon: "🗄️", level: 88 },
  { name: "API Integrations", icon: "🔗", level: 88 },
  { name: "Lead Funnels", icon: "🎯", level: 92 },
  { name: "Automation", icon: "⚙️", level: 91 },
  { name: "Analytics", icon: "📊", level: 89 },
  { name: "CRM Workflows", icon: "🧩", level: 90 },
];



const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function BentoHero() {
  return (
    <>
      <section id="about" className="section min-h-screen py-20">
  <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="show"
    className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[200px]"
  >
    {/* Main Title - Spans 2x2 */}
    <motion.div
      variants={itemVariants}
      className="md:col-span-2 md:row-span-2 rounded-3xl bg-linear-to-br from-(--primary) to-purple-600 p-5 md:p-8 flex flex-col justify-between text-white overflow-hidden relative min-h-[420px] md:min-h-0"
    >
      <div className="absolute inset-0 bg-grid-white/10 mask-[linear-gradient(0deg,transparent,black)]" />
      {/* Top row — name + availability */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-sm font-semibold text-white/80 tracking-wide">El-Mehdi Smerjel</span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-300 bg-emerald-300/10 border border-emerald-300/20 px-3 py-1 rounded-full">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Available
        </span>
      </div>
      <div className="grow" />
      <div className="relative z-10 flex flex-col gap-4 mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-2 leading-none"
          
        >
          <span className="text-xl sm:text-2xl font-semibold text-white/60">
            The Engineer Who Markets.
          </span>
          <span className="text-3xl sm:text-4xl font-black text-emerald-300">
            The Marketer Who Builds.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-white/60 max-w-xs leading-relaxed"
        >
          Helping startups and businesses turn websites into revenue systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-between mt-6"
        >
          <div className="flex gap-2">
            <a
              href="#contact"
              className="rounded-xl bg-white text-(--primary) px-4 py-2.5 text-sm font-semibold hover:bg-emerald-300 hover:text-white transition-all hover:scale-105 active:scale-95"
            >
              Let's Talk
            </a>
            <a
              href="#work"
              className="rounded-xl bg-white/20 backdrop-blur-sm px-4 py-2.5 text-sm font-semibold hover:bg-white/30 transition-all"
            >
              View Projects
            </a>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-2xl font-black text-white/20 leading-none">12+</span>
            <span className="text-[9px] font-medium text-white/25 uppercase tracking-widest">yrs exp</span>
          </div>
        </motion.div>
      </div>
    </motion.div>

    {/* Live Clock */}
    <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1">
      <InteractiveCard className="h-full">
        <LiveClock />
      </InteractiveCard>
    </motion.div>

    {/* Metric - Projects + Photo */}
    <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1">
      <InteractiveCard className="h-full">
        <ProjectsCard />
      </InteractiveCard>
    </motion.div>

    <motion.div variants={itemVariants} className="md:col-span-2 md:row-span-2">
      <InteractiveCard className="h-full">
        <MarketingMetrics />
      </InteractiveCard>
    </motion.div>

    {/* Skills Pills */}
    <motion.div
      variants={itemVariants}
      className="md:col-span-2 md:row-span-1 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/20 p-6 overflow-hidden"
    >
      <h2 className="text-sm font-semibold text-(--foreground) mb-4">
        Core Skills
      </h2>
      <div className="grid grid-cols-2 md:flex md:flex-wrap gap-2">
        {[
          "Lead Generation", "Meta & Google Ads", "SEO Strategy", "Email Marketing", "Conversion Funnels",
          "Next.js", "TypeScript", "PostgreSQL", "API Integrations", "Tailwind CSS",
        ].map((skill, i) => (
          <span
            key={skill}
            className={`px-3 py-1.5 rounded-full border text-xs font-medium tracking-wide text-center ${
              i < 5
                ? "border-(--primary)/20 bg-(--primary)/5 text-(--foreground)"
                : "border-(--border) bg-white text-(--foreground)"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>

    {/* Stats + Social */}
    <motion.div
      variants={itemVariants}
      className="md:col-span-2 md:row-span-1 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/20 p-6 flex flex-col items-center justify-center gap-3"
    >
      <div className="grid grid-cols-3 divide-x divide-(--border) w-full">
        {[
          { value: "47+",  label: "Projects Shipped" },
          { value: "0",    label: "Failed Launches" },
          { value: "4.9★", label: "Avg Rating" },
          
        ].map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center gap-1 px-2">
            <div className="h-0.5 w-6 rounded-full bg-(--primary) mb-1" />
            <span className="text-xl font-bold text-(--foreground) tabular-nums leading-none">{value}</span>
            <span className="text-[11px] text-(--muted) text-center leading-snug">{label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1 mt-1">
        {[
          { label: "GitHub",   href: "https://github.com/smrelmehdi" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/el-mehdi-smerjel/" },
          { label: "Twitter",  href: "https://x.com/ElMehdii87" },
        ].map(({ label, href }, i) => (
          <React.Fragment key={label}>
            {i > 0 && <span className="text-(--border) select-none">·</span>}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 text-xs font-semibold text-(--primary) hover:text-(--foreground) transition-colors"
            >
              {label}
            </a>
          </React.Fragment>
        ))}
      </div>
    </motion.div>

    {/* CTA Card */}
    <motion.div
      variants={itemVariants}
      className="md:col-span-2 md:row-span-1 rounded-3xl bg-linear-to-br from-(--primary) to-purple-600 p-6 text-white flex items-center justify-between overflow-hidden relative group cursor-pointer"
      whileHover={{ scale: 1.02 }}
    >
      <div className="absolute inset-0 bg-linear-to-tr from-purple-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10 flex flex-col gap-1.5">
        <h2 className="text-xl font-bold leading-snug">
          Let's Build Your Growth System
        </h2>
        <p className="text-xs opacity-75 tracking-wide">
          Websites&nbsp;•&nbsp;Funnels&nbsp;•&nbsp;Automation&nbsp;•&nbsp;Analytics
        </p>
        <a
          href="#contact"
          className="mt-1 self-start rounded-lg bg-white/15 hover:bg-emerald-300 hover:text-white px-4 py-1.5 text-xs font-semibold transition-all"
         
        >
          Let's Talk →
        </a>
      </div>
      <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm group-hover:scale-110 transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(52,211,153,0.4)]">
        
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M4 11h14M12 5l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </motion.div>
  </motion.div>
</section>

      {/* Terminal Easter Egg */}
      <TerminalEasterEgg />
    </>
  );
}
