"use client";

import { motion } from "framer-motion";

interface SkillPillProps {
  name: string;
  icon: string;
  level: number;
  delay?: number;
}

export default function SkillPill({
  name,
  icon,
  level,
  delay = 0,
}: SkillPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -2, scale: 1.02 }}
      className="group relative w-full"
    >
      <div className="flex items-center gap-2.5 rounded-2xl border border-white/40 bg-white/70 px-3 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur-md transition-all duration-300 hover:border-[var(--primary)]/20 hover:bg-white/90">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary)]/12 to-purple-500/12 text-sm">
          {icon}
        </div>

        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-medium text-[var(--foreground)] whitespace-nowrap">
            {name}
          </div>

          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${level}%` }}
              transition={{ duration: 0.9, delay: delay + 0.2 }}
              className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-purple-500"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}