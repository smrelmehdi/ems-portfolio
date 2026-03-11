"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    quote:
      "Mehdi delivered something we didn't think was possible in the timeline. The platform went from a slow legacy system to a 99/100 PageSpeed score, and our leads started routing automatically within a week of launch. It felt like years of work done in weeks.",
    name: "Abdulaziz Bin Saud Altamimi",
    role: "Chairman, Altamimi Real Estate",
    url: "altamimirealestate.com",
    initials: "AA",
    avatarBg: "bg-indigo-100",
    avatarText: "text-indigo-600",
    metrics: [
      { value: "99/100", label: "PageSpeed" },
      { value: "10×", label: "Load Speed" },
      { value: "80%", label: "Faster Leads" },
    ],
  },
  {
    quote:
      "Working with Mehdi was one of the best decisions I made for my brand. He understood immediately what I needed — a site that works as hard as I do. Clean, fast, and built to convert visitors into real business enquiries.",
    name: "Nada Ehlali",
    role: "Founder & Investor",
    url: "nadaehlali.com",
    initials: "NE",
    avatarBg: "bg-rose-100",
    avatarText: "text-rose-600",
    metrics: [
      { value: "3×", label: "Enquiries" },
      { value: "< 1s", label: "Load Time" },
      { value: "5★", label: "Rating" },
    ],
  },
  {
    quote:
      "Mehdi built us a sales pipeline that completely changed how our team operates. Lead routing used to be a daily headache — now it's fully automated and our follow-up rate is through the roof. Genuinely game-changing for our sales floor.",
    name: "Mohammed Alshamrani",
    role: "Head of Sales, Invest Altamimi",
    url: "investaltamimi.com",
    initials: "MS",
    avatarBg: "bg-blue-100",
    avatarText: "text-blue-600",
    metrics: [
      { value: "90%", label: "Automated" },
      { value: "2×", label: "Close Rate" },
      { value: "4 wks", label: "Delivery" },
    ],
  },
  {
    quote:
      "Mehdi has a rare combination of technical depth and business thinking. He didn't just build what I asked for — he spotted gaps in my funnel I hadn't noticed and fixed them before they cost me. That kind of initiative is hard to find.",
    name: "Mehdi Karim",
    role: "Founder & Investor",
    url: "mehdikarim.com",
    initials: "MK",
    avatarBg: "bg-violet-100",
    avatarText: "text-violet-600",
    metrics: [
      { value: "4.2×", label: "ROAS" },
      { value: "+60%", label: "Conversions" },
      { value: "5★", label: "Rating" },
    ],
  },
  {
    quote:
      "The analytics stack Mehdi set up gave our marketing team real clarity for the first time. We could finally see which campaigns were generating qualified leads versus just traffic. Our media budget got 40% more efficient in the first month.",
    name: "Mouad Sahif",
    role: "Head of Marketing, Synergie Medical",
    url: "synergiemedical.ma",
    initials: "MSa",
    avatarBg: "bg-emerald-100",
    avatarText: "text-emerald-600",
    metrics: [
      { value: "40%", label: "Budget Saved" },
      { value: "100%", label: "Data Clarity" },
      { value: "2×", label: "Faster Calls" },
    ],
  },
];

function StarRating() {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 9.5l-3.2 1.9.6-3.6L2.8 5.3l3.6-.5L8 1.5z"
            fill="#fbbf24"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section id="testimonials" ref={ref} className="section py-20 md:py-28">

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
            Client Stories
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-(--foreground)">
            Results Clients Talk About
          </h2>
          <p className="text-(--muted) text-base md:text-lg md:pb-1.5">
            Results that speak louder than promises.
          </p>
        </div>
      </motion.div>

      {/* Testimonial card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="relative rounded-3xl overflow-hidden"
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-linear-to-br from-(--primary) to-purple-700" />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[40px_40px]" />
        {/* Glow orbs */}
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-yellow-300/10 blur-3xl" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-pink-400/10 blur-3xl" />

        <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start lg:items-center">

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="contents"
            >
              {/* Quote side */}
              <div className="flex-1 min-w-0">
                <div className="text-[80px] leading-none font-black text-white/20 select-none -mb-4">&ldquo;</div>

                <blockquote className="text-white text-lg md:text-xl lg:text-2xl font-medium leading-relaxed">
                  {t.quote}
                </blockquote>

                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl border-2 border-white/30 shrink-0 flex items-center justify-center font-bold text-sm"
                    style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <StarRating />
                    <p className="text-white font-bold text-sm mt-1">{t.name}</p>
                    <p className="text-white/70 text-xs">{t.role}</p>
                    {t.url && (
                      <p className="text-white/40 text-[10px] font-mono mt-0.5">{t.url}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Metrics side */}
              <div className="shrink-0 w-full lg:w-auto">
                <div className="grid grid-cols-3 lg:grid-cols-1 gap-2 lg:gap-4">
                  {t.metrics.map(({ value, label }) => (
                    <div
                      key={label}
                      className="rounded-xl lg:rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-3 lg:px-5 lg:py-4 text-white text-center lg:text-left"
                    >
                      <div className="text-xl lg:text-3xl font-black leading-none">{value}</div>
                      <div className="text-[9px] lg:text-[10px] font-semibold uppercase tracking-tight lg:tracking-widest opacity-70 mt-1 leading-tight">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </motion.div>

      {/* Dot indicators */}
      <div className="mt-5 flex items-center justify-center gap-0">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className="p-3 flex items-center justify-center"
          >
            <span
              className={`transition-all duration-300 rounded-full block ${
                i === current
                  ? "w-6 h-2.5 bg-(--primary)"
                  : "w-2.5 h-2.5 bg-(--border) hover:bg-(--muted)"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Social proof strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        className="mt-4 rounded-2xl border border-(--border) bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">AA</div>
            <div className="w-8 h-8 rounded-full bg-rose-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-rose-600">NE</div>
            <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-600">MS</div>
            <div className="w-8 h-8 rounded-full bg-violet-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-violet-600">MK</div>
            <div className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-emerald-600">MS</div>
          </div>
          <p className="text-sm text-(--muted)">
            <span className="font-semibold text-(--foreground)">Trusted by founders &amp; leaders</span> across real estate, investment &amp; healthcare
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-lg font-black text-(--foreground)">100%</div>
            <div className="text-[10px] uppercase tracking-widest text-(--muted) font-semibold">Satisfaction</div>
          </div>
          <div className="h-8 w-px bg-(--border)" />
          <div className="text-center">
            <div className="text-lg font-black text-(--foreground)">5.0</div>
            <div className="flex justify-center mt-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="10" height="10" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 9.5l-3.2 1.9.6-3.6L2.8 5.3l3.6-.5L8 1.5z" fill="#fbbf24" />
                </svg>
              ))}
            </div>
          </div>
          <div className="h-8 w-px bg-(--border)" />
          <div className="text-center">
            <div className="text-lg font-black text-(--foreground)">15+</div>
            <div className="text-[10px] uppercase tracking-widest text-(--muted) font-semibold">Clients</div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
