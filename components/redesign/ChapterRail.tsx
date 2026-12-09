"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import s from "./ChapterRail.module.css";

const CHAPTERS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Altamimi" },
  { id: "heyyusuf", label: "HeyYusuf" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Start a project" },
];

/** Fixed chapter rail: shows where you are in the page and lets you jump. Replaces a menu. */
export default function ChapterRail() {
  const [active, setActive] = useState(0);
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
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className={s.rail} aria-label="Page chapters">
      <span className={s.line} aria-hidden />
      <motion.span className={s.fill} aria-hidden style={{ scaleY: scrollYProgress, height: "calc(100% - 28px)" }} />
      {CHAPTERS.map((c, i) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          className={`${s.item} ${i === active ? s.active : ""}`}
          aria-current={i === active ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className={s.dot} />
          <span className={s.label}>
            <span className={s.num}>0{i + 1}</span>
            {c.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
