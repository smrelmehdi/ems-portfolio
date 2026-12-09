"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import s from "./SiteNav.module.css";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

function overDark() {
  const y = 36;
  return Array.from(document.querySelectorAll("[data-nav-dark]")).some((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom >= y;
  });
}

export default function SiteNav() {
  const { scrollY } = useScroll();
  const last = useRef(0);
  const [show, setShow] = useState(false);
  const [dark, setDark] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const d = y - last.current;
    if (Math.abs(d) < 6) return;
    last.current = y;
    setShow(d < 0 && y > window.innerHeight * 0.6);
    setDark(overDark());
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Main"
          className={`${s.nav} ${dark ? s.dark : ""}`}
          initial={{ y: -80, x: "-50%", opacity: 0 }}
          animate={{ y: 0, x: "-50%", opacity: 1 }}
          exit={{ y: -80, x: "-50%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        >
          <Link href="/" className={s.brand} aria-label="Mehdi, home">
            Mehdi<span className={s.dot}>.</span>
          </Link>
          <div className={s.links}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={s.link}>
                {l.label}
              </Link>
            ))}
          </div>
          <Link href="/#contact" className={s.cta}>
            Start a project <span className={s.arrow}>→</span>
          </Link>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
