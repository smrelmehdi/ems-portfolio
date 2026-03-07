"use client";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="w-full border-b border-(--border) bg-white/60 backdrop-blur-lg shadow-lg">
      <div className="section flex h-20 items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-lg font-semibold tracking-tight text-(--primary) drop-shadow-md"
        >
          EMS.
        </motion.div>

        <nav className="hidden gap-8 text-sm text-(--muted) md:flex">
          {["About", "Work", "Services", "Testimonials"].map((item, idx) => (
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
              <motion.span
                layoutId="underline"
                className="absolute left-0 -bottom-1 h-0.5 w-full bg-(--primary) opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.2 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.a
          href="#contact"
          className="rounded-xl bg-(--primary) px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 shadow-lg"
          whileHover={{ scale: 1.07, boxShadow: "0 4px 24px rgba(0,0,0,0.12)" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Contact
        </motion.a>
      </div>
    </header>
  );
}