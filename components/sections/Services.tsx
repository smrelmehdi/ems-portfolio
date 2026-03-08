"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

// --- Data -------------------------------------------------------------------

const services = [
  {
    img: "/icon-platforms.png",
    alt: "Website & Web App icon",
    bg: "bg-white",
    title: "Websites & Web Apps",
    description: "Fast, modern websites and web applications built to convert — from landing pages to full platforms. SEO-ready and built to scale.",
    tags: ["Next.js", "Supabase", "Vercel"],
    href: "#contact",
  },
  {
    img: "/icon-crm.png",
    alt: "CRM & Lead Systems icon",
    bg: "bg-white",
    title: "CRM & Lead Systems",
    description: "Systems that capture, qualify and route leads automatically — so no opportunity slips through. From contact forms to full CRM pipelines.",
    tags: ["React", "Supabase", "APIs"],
    href: "#contact",
  },
  {
    img: "/icon-automation.png",
    alt: "Marketing & Lead Generation icon",
    bg: "bg-white",
    title: "Marketing & Lead Generation",
    description: "Paid campaigns, landing pages and conversion funnels designed to bring in real leads — not just traffic. Meta, Google and organic strategies.",
    tags: ["Meta Ads", "Google Ads", "SEO"],
    href: "#contact",
  },
  {
    img: "/icon-analytics.png",
    alt: "Analytics & Reporting icon",
    bg: "bg-white",
    title: "Analytics & Reporting",
    description: "Know exactly what's working and what isn't. Custom dashboards and tracking setups that turn your data into decisions you can act on.",
    tags: ["GA4", "Search Console", "Dashboards"],
    href: "#contact",
  },
];

// --- Main Section ------------------------------------------------------------

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="section py-20 md:py-28">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-12 md:mb-16"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-[var(--primary)]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            What I Build
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[var(--foreground)]">
            Services I Offer
          </h2>
          <p className="text-[var(--muted)] text-base md:text-lg md:pb-1.5">
            From websites to campaigns — everything you need to grow online, in one place.
          </p>
        </div>
      </motion.div>

      {/* Cards grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {services.map(({ img, alt, bg, title, description, tags, href }) => (
          <motion.a
            key={title}
            href={href}
            variants={item}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="group relative flex gap-5 rounded-3xl bg-white border border-[var(--border)] p-7 shadow-sm hover:shadow-md hover:border-[var(--primary)]/30 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

            {/* Icon */}
            <div className={`relative z-10 shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center overflow-hidden transition-colors duration-300 ${bg}`}>
              <Image src={img} alt={alt} width={52} height={52} className="object-contain drop-shadow-sm" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)] leading-tight mb-1.5">{title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{description}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1.5">
                  {tags.map((t, i) => (
                    <span key={t} className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[var(--primary)]">{t}</span>
                      {i < tags.length - 1 && <span className="text-indigo-300 text-[10px]">&middot;</span>}
                    </span>
                  ))}
                </div>
                <div className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] transition-all duration-300">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[var(--muted)] group-hover:text-white transition-colors duration-300">
                    <path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>

      {/* CTA strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        className="mt-4"
      >
        <div className="relative rounded-3xl bg-gradient-to-br from-[var(--primary)] to-purple-700 p-6 md:px-10 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden group cursor-default">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-yellow-300/15 blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/20 border border-emerald-400/30 px-3 py-1 text-[10px] font-bold text-emerald-300 uppercase tracking-widest">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for projects
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold">Ready to build something that works?</h3>
            <p className="text-sm opacity-80 mt-1">{"Let\u2019s scope your project \u2014 usually a 30-min call is all it takes."}</p>
          </div>
          <a
            href="#contact"
            className="relative z-10 shrink-0 rounded-xl bg-white text-[var(--primary)] px-6 py-3 text-sm font-semibold hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            {"Let\u2019s Talk \u2192"}
          </a>
        </div>
      </motion.div>

    </section>
  );
}
