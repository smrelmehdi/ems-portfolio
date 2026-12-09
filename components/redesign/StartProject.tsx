"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SELECTION_EVENT, SELECTION_KEY, SERVICES, type Service } from "./services";
import s from "./StartProject.module.css";

const WHATSAPP = "971585157295";
const EMAIL = "hello@smehdi.dev";

type Status = "idle" | "sending" | "sent" | "error";

function readSelection(): Service["id"][] {
  try {
    const raw = sessionStorage.getItem(SELECTION_KEY);
    const ids = raw ? (JSON.parse(raw) as string[]) : [];
    return SERVICES.filter((x) => ids.includes(x.id)).map((x) => x.id);
  } catch {
    return [];
  }
}

export default function StartProject() {
  const [picked, setPicked] = useState<Service["id"][]>([]);
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const mounted = useRef(0);

  // Pick up the service chosen on a "Start with this" card.
  useEffect(() => {
    mounted.current = Date.now();
    const sync = () => {
      const sel = readSelection();
      if (sel.length) setPicked(sel);
    };
    const onPick = (e: Event) => {
      const ids = (e as CustomEvent<Service["id"][]>).detail;
      if (Array.isArray(ids)) setPicked(ids);
    };
    sync();
    window.addEventListener(SELECTION_EVENT, onPick);
    return () => window.removeEventListener(SELECTION_EVENT, onPick);
  }, []);

  const names = SERVICES.filter((x) => picked.includes(x.id)).map((x) => x.name);
  const waText = encodeURIComponent(
    names.length ? `Hi Mehdi, I'd like to start a project: ${names.join(", ")}.` : "Hi Mehdi, I'd like to start a project.",
  );

  const toggle = (id: Service["id"]) => setPicked((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          website: form.website,
          message: `Services: ${names.length ? names.join(", ") : "Not sure yet"}\n\n${form.message}`,
          _ts: String(mounted.current),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong. Please try again, or message me on WhatsApp.");
        return;
      }
      setStatus("sent");
      try {
        sessionStorage.removeItem(SELECTION_KEY);
      } catch {
        /* ignore */
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again, or message me on WhatsApp.");
    }
  }

  return (
    <section id="contact" data-nav-dark className={s.section}>
      <div className={s.wrap}>
        <motion.div
          className={s.head}
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className={s.kicker}>START A PROJECT</p>
          <h2 className={s.title}>
            Let&apos;s build <span className={s.serif}>yours.</span>
          </h2>
          <p className={s.sub}>Tell me what you need. I reply within 24 hours.</p>
        </motion.div>

        <motion.div
          className={s.grid}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className={s.card}>
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div key="done" className={s.done} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                  <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
                    <motion.circle cx="32" cy="32" r="29" fill="none" stroke="#16A34A" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                    <motion.path d="M20 33 L28 41 L45 24" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
                  </svg>
                  <p className={s.doneTitle}>Got it, thank you.</p>
                  <p className={s.doneText}>I&apos;ll read your brief and reply within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} initial={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  <div>
                    <p className={s.label}>WHAT DO YOU NEED?</p>
                    <div className={s.chips}>
                      {SERVICES.map((x) => (
                        <motion.button
                          key={x.id}
                          type="button"
                          layout
                          aria-pressed={picked.includes(x.id)}
                          onClick={() => toggle(x.id)}
                          className={`${s.chip} ${picked.includes(x.id) ? s.chipOn : ""}`}
                          whileTap={{ scale: 0.95 }}
                        >
                          {picked.includes(x.id) ? "✓ " : ""}
                          {x.name}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className={s.row}>
                    <label className={s.field}>
                      Your name
                      <input className={s.input} name="name" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </label>
                    <label className={s.field}>
                      Email
                      <input className={s.input} name="email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </label>
                  </div>

                  <label className={s.field}>
                    Tell me about your project
                    <textarea className={s.input} name="message" required rows={4} placeholder="What does your business do, and what should this project achieve?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </label>

                  <label className={s.trap} aria-hidden>
                    Website
                    <input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                  </label>

                  {status === "error" && <p className={s.error} role="alert">{error}</p>}

                  <button type="submit" className={s.submit} disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send my brief →"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <div className={s.side}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <h3 className={s.sideTitle}>Prefer WhatsApp?</h3>
              <p className={s.sideText}>Send a message and I&apos;ll get back to you the same day.</p>
            </div>
            <ul className={s.promise}>
              <li>Fixed price before we start</li>
              <li>Weekly updates until launch</li>
              <li>No calls needed, unless you want one</li>
            </ul>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a className={s.wa} href={`https://wa.me/${WHATSAPP}?text=${waText}`} target="_blank" rel="noopener noreferrer">
                Message on WhatsApp
              </a>
              <a className={s.mail} href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
