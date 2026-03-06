"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedMetricProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  icon?: React.ReactNode;
  duration?: number;
}

export default function AnimatedMetric({ 
  value, 
  label, 
  suffix = "", 
  prefix = "",
  icon,
  duration = 2 
}: AnimatedMetricProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000 });
  const displayValue = useMotionValue(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      displayValue.set(Math.round(latest));
    });
  }, [springValue, displayValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-2 rounded-2xl bg-white/50 p-6 backdrop-blur-sm border border-white/20"
    >
      {icon && <div className="text-3xl mb-2">{icon}</div>}
      <motion.div className="text-4xl font-bold text-[var(--foreground)]">
        {prefix}
        <motion.span>{displayValue}</motion.span>
        {suffix}
      </motion.div>
      <div className="text-sm text-[var(--muted)] text-center">{label}</div>
    </motion.div>
  );
}
