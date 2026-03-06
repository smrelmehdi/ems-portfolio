"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function LiveClock() {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");
  const date = time.toLocaleDateString("en-US", { 
    weekday: "long", 
    month: "short", 
    day: "numeric" 
  });

  if (!mounted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl border border-white/10 p-6"
      >
        <div className="text-5xl font-bold text-[var(--foreground)] tabular-nums">
          --:--
        </div>
        <div className="text-sm text-[var(--muted)] mt-2">Loading...</div>
        <div className="text-xs text-[var(--muted)] mt-1">Building the future, one line at a time</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl border border-white/10 p-6"
    >
      <div className="text-5xl font-bold text-[var(--foreground)] tabular-nums">
        {hours}:{minutes}
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          :{seconds}
        </motion.span>
      </div>
      <div className="text-sm text-[var(--muted)] mt-2">{date}</div>
      <div className="text-xs text-[var(--muted)] mt-1">Building the future, one line at a time</div>
    </motion.div>
  );
}
