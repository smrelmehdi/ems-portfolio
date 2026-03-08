"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    quote:
      "Mehdi delivered something we didn't think was possible in the timeline. The platform went from a slow legacy system to a 99/100 PageSpeed score, and our leads started routing automatically within a week of launch. It felt like years of work done in weeks.",
    name: "Mohammed Al-Tamimi",
    role: "CEO, Altamimi Real Estate",
    initials: "MA",
    metrics: [
      { value: "99/100", label: "PageSpeed" },
      { value: "10×", label: "Load Speed" },
      { value: "80%", label: "Faster Leads" },
    ],
  },
  {
    quote:
      "Working with Mehdi transformed our sales process overnight. He built a CRM pipeline that automated 90% of our follow-up and our team now spends time closing, not chasing.",
    name: "Sarah A.",
    role: "Founder, Fintech Startup",
    initials: "SA",
    metrics: [
      { value: "90%", label: "Automated" },
      { value: "3×", label: "More Deals" },
      { value: "4 wks", label: "Delivery" },
    ],
  },
  {
    quote:
      "The analytics dashboard Mehdi built gave us visibility we never had before. We finally understand where our revenue comes from and can make confident decisions every week.",
    name: "Khalid R.",
    role: "Head of Growth, SaaS Co.",
    initials: "KR",
    metrics: [
      { value: "100%", label: "Data Clarity" },
      { value: "2×", label: "Faster Decisions" },
      { value: "5★", label: "Rating" },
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
          <div className="h-px w-10 bg-[var(--primary)]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            Client Stories
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[var(--foreground)]">
            What Clients Say
          </h2>
          <p className="text-[var(--muted)] text-base md:text-lg md:pb-1.5">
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
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-purple-700" />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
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
                  <div className="w-12 h-12 rounded-2xl border-2 border-white/30 shrink-0 bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <StarRating />
                    <p className="text-white font-bold text-sm mt-1">{t.name}</p>
                    <p className="text-white/70 text-xs">{t.role}</p>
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
      <div className="mt-5 flex items-center justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? "w-6 h-2.5 bg-[var(--primary)]"
                : "w-2.5 h-2.5 bg-[var(--border)] hover:bg-[var(--muted)]"
            }`}
          />
        ))}
      </div>

      {/* Social proof strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        className="mt-4 rounded-2xl border border-[var(--border)] bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">MA</div>
            <div className="w-8 h-8 rounded-full bg-violet-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-violet-600">SA</div>
            <div className="w-8 h-8 rounded-full bg-pink-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-pink-600">KR</div>
          </div>
          <p className="text-sm text-[var(--muted)]">
            <span className="font-semibold text-[var(--foreground)]">Trusted by founders</span> across real estate, fintech &amp; SaaS
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-lg font-black text-[var(--foreground)]">100%</div>
            <div className="text-[10px] uppercase tracking-widest text-[var(--muted)] font-semibold">Satisfaction</div>
          </div>
          <div className="h-8 w-px bg-[var(--border)]" />
          <div className="text-center">
            <div className="text-lg font-black text-[var(--foreground)]">5.0</div>
            <div className="flex justify-center mt-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="10" height="10" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 9.5l-3.2 1.9.6-3.6L2.8 5.3l3.6-.5L8 1.5z" fill="#fbbf24" />
                </svg>
              ))}
            </div>
          </div>
          <div className="h-8 w-px bg-[var(--border)]" />
          <div className="text-center">
            <div className="text-lg font-black text-[var(--foreground)]">12+</div>
            <div className="text-[10px] uppercase tracking-widest text-[var(--muted)] font-semibold">Clients</div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
