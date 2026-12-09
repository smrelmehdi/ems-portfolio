"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import s from "./ChapterRail.module.css";

const CHAPTERS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Altamimi" },
  { id: "heyyusuf", label: "HeyYusuf" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Start a project" },
];

/**
 * Small chapter pill in the top-right corner: shows the current chapter and
 * overall progress, and opens a list to jump anywhere. Stays out of the content.
 */
export default function ChapterRail() {
  const [active, setActive] = useState(0);
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      let current = 0;
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= mid) current = i;
      });
      setActive(current);
      setShow(window.scrollY > window.innerHeight * 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", close);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={ref}
          className={`${s.wrap} ${open ? s.open : ""}`}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
        >
          <button type="button" className={s.pill} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Chapters">
            <svg className={s.ring} viewBox="0 0 26 26" aria-hidden>
              <circle cx="13" cy="13" r="10" fill="none" stroke="#ffffff22" strokeWidth="2.5" />
              <motion.circle cx="13" cy="13" r="10" fill="none" stroke="#F5A97F" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
            </svg>
            <span className={s.num}>0{active + 1}</span>
            <AnimatePresence mode="wait">
              <motion.span key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                {CHAPTERS[active].label}
              </motion.span>
            </AnimatePresence>
            <span className={s.chev} aria-hidden>▼</span>
          </button>

          <AnimatePresence>
            {open && (
              <motion.nav
                className={s.menu}
                aria-label="Page chapters"
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                style={{ transformOrigin: "100% 0" }}
              >
                {CHAPTERS.map((c, i) => (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    className={`${s.item} ${i === active ? s.itemActive : ""}`}
                    aria-current={i === active ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(c.id);
                    }}
                  >
                    <span className={s.itemNum}>0{i + 1}</span>
                    {c.label}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
