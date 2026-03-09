"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const navItems = ["About", "Work", "Services", "Testimonials"];
const blogLink = { label: "Blog", href: "/blog" };

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-(--border) bg-white/60 backdrop-blur-lg shadow-lg sticky top-0 z-40">
      <div className="section flex h-20 items-center justify-between">
        {/* Logo */}
        <motion.a
          href="/"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex items-center"
        >
          <span
            className="text-2xl font-black tracking-tight select-none"
            style={{
              background: "linear-gradient(90deg, #ec4899 0%, #8b5cf6 55%, #6366f1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            EMS_
          </span>
        </motion.a>

        {/* Desktop nav */}
        <nav className="hidden gap-8 text-sm text-(--muted) md:flex">
          {navItems.map((item, idx) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              className="transition hover:text-(--foreground) relative"
              whileHover={{ scale: 1.08 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.a
            href={blogLink.href}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + navItems.length * 0.1 }}
            className="transition hover:text-(--foreground) relative"
            whileHover={{ scale: 1.08 }}
          >
            {blogLink.label}
          </motion.a>
        </nav>

        {/* Desktop CTA */}
        <motion.a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white transition shadow-lg"
          style={{ background: "linear-gradient(90deg, #ec4899 0%, #8b5cf6 55%, #6366f1 100%)" }}
          whileHover={{ scale: 1.07, boxShadow: "0 4px 28px rgba(139,92,246,0.35)" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          Let&apos;s Talk
        </motion.a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg hover:bg-black/5 transition-colors"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-5 h-0.5 bg-(--foreground) rounded-full origin-center"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.15 }}
            className="block w-5 h-0.5 bg-(--foreground) rounded-full"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-5 h-0.5 bg-(--foreground) rounded-full origin-center"
          />
        </button>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-(--border) bg-white/90 backdrop-blur-lg"
          >
            <nav className="section flex flex-col py-4 gap-1">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-2 text-sm font-medium text-(--muted) hover:text-(--foreground) hover:bg-black/5 rounded-lg transition-colors"
                >
                  {item}
                </a>
              ))}
              <a
                href={blogLink.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-2 text-sm font-medium text-(--muted) hover:text-(--foreground) hover:bg-black/5 rounded-lg transition-colors"
              >
                {blogLink.label}
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-xl bg-(--primary) px-4 py-3 text-sm font-medium text-white text-center transition hover:opacity-90"
              >
                Contact
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}