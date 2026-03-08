"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TZ = "Asia/Dubai";

function getDubaiParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "--";
  const dateStr = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(date);

  return { hours: get("hour"), minutes: get("minute"), seconds: get("second"), dateStr };
}

export default function LiveClock() {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { hours, minutes, seconds, dateStr } = getDubaiParts(time);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-full bg-linear-to-br from-purple-500/10 to-blue-500/10 rounded-2xl border border-white/10 p-6 gap-1"
    >
      {/* City label */}
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-(--primary) mb-1">
        <span>📍</span> Dubai, UAE
      </div>

      {/* Time */}
      <div className="text-5xl font-bold text-(--foreground) tabular-nums">
        {mounted ? (
          <>
            {hours}:{minutes}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              :{seconds}
            </motion.span>
          </>
        ) : (
          "--:--"
        )}
      </div>

      {/* Date */}
      <div className="text-sm text-(--muted)">{mounted ? dateStr : ""}</div>

      {/* Status */}
      <div className="flex items-center gap-1.5 text-xs text-(--muted) mt-1">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
        </span>
        Available · UTC+4
      </div>
    </motion.div>
  );
}
