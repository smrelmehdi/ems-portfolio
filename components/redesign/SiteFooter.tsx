"use client";

import { motion } from "framer-motion";
import Availability from "./Availability";
import s from "./SiteFooter.module.css";

const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
  { label: "Blog", href: "/blog" },
];

const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/el-mehdi-smerjel/" },
  { label: "GitHub", href: "https://github.com/smrelmehdi" },
  { label: "X", href: "https://x.com/ElMehdii87" },
];

export default function SiteFooter() {
  return (
    <footer data-nav-dark className={s.footer}>
      <motion.div
        className={s.sign}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <p className={s.name}>
          Mehdi<span className={s.dot}>.</span>
        </p>
        <Availability tone="dark" className={s.avail} />
      </motion.div>

      <nav className={s.links} aria-label="Footer">
        {NAV.map((l) => (
          <a key={l.label} href={l.href}>{l.label}</a>
        ))}
        <span className={s.sep} aria-hidden />
        {SOCIAL.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
        ))}
      </nav>

      <div className={s.bottom}>
        <span>© 2026 Mehdi · Designed and built in Dubai</span>
        <a href="#top" className={s.top} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
