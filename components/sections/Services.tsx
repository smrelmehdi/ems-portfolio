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
    title: "Websites & Web Apps",
    description: "Fast, modern websites and web applications built to convert — from landing pages to full platforms. SEO-ready and built to scale.",
    tags: ["Next.js", "Supabase", "Vercel"],
    href: "#contact",
    num: "01",
    numStyle: "bg-violet-100 text-violet-600 ring-1 ring-violet-200",
  },
  {
    img: "/icon-crm.png",
    alt: "CRM & Lead Systems icon",
    title: "CRM & Lead Systems",
    description: "I build custom CRM systems from scratch — tailored to your exact workflow, fully automated, and designed to deliver serious results from day one.",
    tags: ["React", "Supabase", "APIs"],
    href: "#contact",
    num: "02",
    numStyle: "bg-blue-100 text-blue-600 ring-1 ring-blue-200",
  },
  {
    img: "/icon-automation.png",
    alt: "Marketing & Lead Generation icon",
    title: "Marketing & Lead Generation",
    description: "Paid campaigns, landing pages and conversion funnels designed to bring in real leads — not just traffic. Meta, Google and organic strategies.",
    tags: ["Meta Ads", "Google Ads", "SEO"],
    href: "#contact",
    num: "03",
    numStyle: "bg-orange-100 text-orange-600 ring-1 ring-orange-200",
  },
  {
    img: "/icon-analytics.png",
    alt: "Analytics & Reporting icon",
    title: "Analytics & Reporting",
    description: "Know exactly what's working and what isn't. Custom dashboards and tracking setups that turn your data into decisions you can act on.",
    tags: ["GA4", "Search Console", "Dashboards"],
    href: "#contact",
    num: "04",
    numStyle: "bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200",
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
          <div className="h-px w-10 bg-(--primary)" />
          <span className="text-xs font-semibold uppercase tracking-widest text-(--primary)">
            What I Do
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-(--foreground)">
            Services I Offer
          </h2>
          <p className="text-(--muted) text-base md:text-lg md:pb-1.5">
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
        {services.map(({ img, alt, title, description, tags, href, num, numStyle }) => (
          <motion.a
            key={title}
            href={href}
            variants={item}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="group relative flex flex-col md:flex-row gap-4 md:gap-5 rounded-3xl bg-white border border-(--border) p-6 md:p-7 shadow-sm hover:shadow-md hover:border-(--primary)/30 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-linear-to-br from-(--primary)/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

            {/* Mobile: icon + title row. Desktop: icon alone */}
            <div className="relative z-10 flex items-center gap-3 md:block">
              <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white flex items-center justify-center overflow-hidden">
                <Image src={img} alt={alt} width={44} height={44} className="object-contain drop-shadow-sm md:hidden" />
                <Image src={img} alt={alt} width={52} height={52} className="object-contain drop-shadow-sm hidden md:block" />
              </div>
              <h3 className="md:hidden text-base font-bold text-(--foreground) leading-tight">{title}</h3>
            </div>

            {/* Content */}
            <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between gap-3">
              <div>
                <h3 className="hidden md:block text-lg font-bold text-(--foreground) leading-tight mb-1.5">{title}</h3>
                <p className="text-sm text-(--muted) leading-relaxed">{description}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1.5">
                  {tags.map((t, i) => (
                    <span key={t} className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-(--primary)">{t}</span>
                      {i < tags.length - 1 && <span className="text-indigo-300 text-[10px]">&middot;</span>}
                    </span>
                  ))}
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black tabular-nums ${numStyle}`}>
                  {num}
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
        <div className="relative rounded-3xl bg-linear-to-br from-(--primary) to-purple-700 p-6 md:px-10 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden group cursor-default">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[40px_40px]" />
          <div className="absolute inset-0 bg-linear-to-tr from-purple-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
            className="relative z-10 shrink-0 rounded-xl bg-white text-(--primary) px-6 py-3 text-sm font-semibold hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            {"Let\u2019s Talk \u2192"}
          </a>
        </div>
      </motion.div>

    </section>
  );
}
