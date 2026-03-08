"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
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
    if (isInView) motionValue.set(47);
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
      {/* Number */}
      <div className="flex flex-col items-center gap-0.5">
        <div className="text-3xl font-bold text-(--foreground) leading-none">
          <span className="text-lg">🚀</span>{" "}
          <motion.span>{displayValue}</motion.span>+
        </div>
        <div className="text-xs text-(--muted) text-center">Projects Shipped</div>
      </div>
      {/* Positioning */}
      <div className="flex flex-col items-center gap-0.5 mt-1 text-xs font-medium">
        <span className="text-red-600">✖ Developer Marketer</span>
        <span className="text-green-700">✔ Growth Partner</span>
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
            className="md:col-span-2 md:row-span-2 rounded-3xl bg-linear-to-br from-(--primary) to-purple-600 p-6 md:p-8 flex flex-col justify-between text-white overflow-hidden relative min-h-65 md:min-h-0"
          >
            <div className="absolute inset-0 bg-grid-white/10 mask-[linear-gradient(0deg,transparent,black)]" />
            <div className="relative z-10">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              >
                Building Digital Systems That{" "}
                <span className="text-yellow-300">Drive Real Growth</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-sm opacity-75 mt-3 font-medium"
              >
                12+ years · Software Engineer &amp; Seasoned Marketer
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="text-sm opacity-60 mt-1"
              >
                Helping startups and companies turn their websites into scalable revenue systems.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3 relative z-10 mt-2"
            >
              <a
                href="#contact"
                className="rounded-xl bg-white text-(--primary) px-6 py-3 text-sm font-semibold hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95"
              >
                Let's Talk
              </a>
              <a
                href="#work"
                className="rounded-xl bg-white/20 backdrop-blur-sm px-6 py-3 text-sm font-semibold hover:bg-white/30 transition-all"
              >
                View Projects
              </a>
            </motion.div>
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
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>🎯</span> Lead Generation
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>📣</span> Meta &amp; Google Ads
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>🔁</span> Marketing Automation
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>📊</span> Analytics &amp; Reporting
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>🧩</span> CRM Workflows
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>⚡</span> Conversion Funnels
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>▲</span> Next.js
              </div>
              <div className="flex items-center gap-1 px-1 py-1 rounded-full bg-white/80 shadow-sm text-(--foreground) text-base font-medium">
                <span>🔗</span> API Integrations
              </div>
            </div>
          </motion.div>

          {/* Compact Metrics Bar + Social Links */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 md:row-span-1 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/20 p-6 flex flex-col items-center justify-center gap-3"
          >
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <span className="text-2xl">😊</span>
                <span className="text-lg font-bold text-(--foreground)">150+</span>
                <span className="text-xs text-(--muted)">Happy Clients</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl">🚀</span>
                <span className="text-lg font-bold text-(--foreground)">47+</span>
                <span className="text-xs text-(--muted)">Projects Shipped</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl">⭐</span>
                <span 
                  className="text-lg font-bold text-(--foreground)"
                  
                >
                  98%
                </span>
                <span className="text-xs text-(--muted)">Satisfaction</span>
              </div>
            </div>
            <div className="flex gap-4 mt-2">
              <a href="https://github.com/smrelmehdi" className="text-(--primary) hover:underline text-xs font-medium">
                GitHub →
              </a>
              <a href="https://www.linkedin.com/in/el-mehdi-smerjel/" className="text-(--primary) hover:underline text-xs font-medium">
                LinkedIn →
              </a>
              <a href="https://x.com/ElMehdii87" className="text-(--primary) hover:underline text-xs font-medium">
                Twitter →
              </a>
            </div>
          </motion.div>

          {/* Enhanced Client Satisfaction 
          <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1">
            <InteractiveCard className="h-full">
               <ClientSatisfactionMetric /> 
            </InteractiveCard>
          </motion.div>  */}

          {/* CTA Card */}
<motion.div
  variants={itemVariants}
  className="md:col-span-2 md:row-span-1 rounded-3xl bg-linear-to-br from-(--primary) to-purple-600 p-6 text-white flex items-center justify-between overflow-hidden relative group cursor-pointer"
  whileHover={{ scale: 1.02 }}
>
  {/* Hover gradient overlay */}
  <div className="absolute inset-0 bg-linear-to-tr from-purple-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

  {/* Text */}
  <div className="relative z-10 flex flex-col gap-1.5">
    <h2 className="text-xl font-bold leading-snug">
      Let's Build Your Growth System
    </h2>
    <p className="text-xs opacity-75 tracking-wide">
      Websites&nbsp;•&nbsp;Funnels&nbsp;•&nbsp;Automation&nbsp;•&nbsp;Analytics
    </p>
    <a
      href="#contact"
      className="mt-1 self-start rounded-lg bg-white/15 hover:bg-yellow-300 hover:text-(--primary) px-4 py-1.5 text-xs font-semibold transition-all"
    >
      Let's Talk →
    </a>
  </div>

  {/* Icon */}
  <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm text-2xl group-hover:scale-110 transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(255,220,100,0.6)]">
    🚀
  </div>
</motion.div>
        </motion.div>
      </section>

      {/* Terminal Easter Egg */}
      <TerminalEasterEgg />
    </>
  );
}
