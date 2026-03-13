"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const CONTACT_EMAIL = "hello@smehdi.dev";

const stats = [
  { value: "24h", label: "Response time" },
  { value: "96%", label: "Client Retention" },
  { value: "47+", label: "Projects shipped" },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "", website: "", _ts: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Record when the form mounted so server can reject instant (bot) submissions
  const mountTime = useRef(Date.now());

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, _ts: String(mountTime.current) }),
        // _trap is a honeypot — bots fill it, we check server-side
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
      } else {
        setStatus("sent");
        setForm({ name: "", email: "", message: "", website: "", _ts: "" });
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <section id="contact" ref={ref} className="section py-20 md:py-28">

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
            Get In Touch
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-(--foreground)">
            Let&apos;s Build Together
          </h2>
          <p className="text-(--muted) text-base md:text-lg md:pb-1.5">
            Have a project in mind? Let&apos;s talk.
          </p>
        </div>
      </motion.div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">

        {/* Left hero card €” photo + identity (spans 2 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-105 lg:min-h-0"
        >
          <Image
            src="/mehdi.jpg"
            alt="Mehdi"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-(--primary)/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />

          <div className="absolute inset-0 z-10 flex flex-col justify-between p-8">
            <div className="flex items-center gap-2 self-start rounded-full bg-black/30 backdrop-blur-sm border border-white/20 px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-white text-xs font-medium">Available for projects</span>
            </div>
            <div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-1">Developer &amp; Marketer</p>
              <h3 className="text-white text-3xl font-black leading-none mb-4">Mehdi</h3>
              <div className="grid grid-cols-3 gap-2">
                {stats.map(({ value, label }) => (
                  <div key={label} className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-3 text-white text-center">
                    <div className="text-xl font-black leading-none">{value}</div>
                    <div className="text-[9px] font-semibold uppercase tracking-tight opacity-60 mt-1 leading-tight">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right €” form card (spans 3 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-3 rounded-3xl border border-(--border) bg-white p-8 md:p-10 flex flex-col justify-between gap-6"
        >
          {/* Trust line */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {["Reply within 24h", "Free discovery call", "No long-term lock-in"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-xs text-(--muted)">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-(--primary) shrink-0">
                  <path d="M3 8l3.5 3.5 6.5-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </span>
            ))}
          </div>

          {/* Success state */}
          {status === "sent" ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 py-10 text-center">
              <div className="w-14 h-14 rounded-full bg-(--primary)/10 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-(--primary)">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold text-(--foreground)">Message sent!</p>
                <p className="text-sm text-(--muted) mt-1">I&apos;ll get back to you within 24 hours.</p>
              </div>
              <button
                onClick={() => setStatus("idle")}
                className="text-xs text-(--primary) underline underline-offset-2 mt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
              {/* Honeypot — named "website" so bots fill it; hidden via CSS position not display:none */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-(--muted)">Name</label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange}
                    placeholder="Your name"
                    className="rounded-xl border border-(--border) bg-[#f8fafc] px-4 py-3 text-sm text-(--foreground) placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--primary) focus:border-transparent transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-(--muted)">Email</label>
                  <input
                    id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="your@email.com"
                    className="rounded-xl border border-(--border) bg-[#f8fafc] px-4 py-3 text-sm text-(--foreground) placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--primary) focus:border-transparent transition"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-(--muted)">Message</label>
                <textarea
                  id="message" name="message" required rows={5}
                  value={form.message} onChange={handleChange}
                  placeholder={`Tell me about your project...\n\n• What are you building?\n• Timeline\n• Budget (optional)`}
                  className="rounded-xl border border-(--border) bg-[#f8fafc] px-4 py-3 text-sm text-(--foreground) placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--primary) focus:border-transparent transition resize-none flex-1 min-h-35"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-red-500">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative w-full overflow-hidden rounded-xl bg-(--primary) text-white font-semibold text-sm py-4 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/15 to-transparent" />
                {status === "sending" ? "Sending…" : "Discuss my project"}
                {status !== "sending" && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-0.5">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </form>
          )}

          {/* Bottom: quick options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-(--muted)">
            <a
              href="https://wa.me/+971585157295"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-(--border) px-4 py-2.5 font-semibold text-(--foreground) hover:border-green-400 hover:text-green-600 transition-colors group"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-green-500">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Quick chat on WhatsApp
            </a>
            <span className="hidden sm:block text-(--border)">/</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 rounded-xl border border-(--border) px-4 py-2.5 font-semibold text-(--foreground) hover:border-(--primary) hover:text-(--primary) transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-(--primary)">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              {CONTACT_EMAIL}
            </a>
          </div>
          <p className="text-center text-xs text-(--muted) mt-2">
            ⚡ Usually replies within a few hours — within 24h at most.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
