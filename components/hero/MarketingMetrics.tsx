"use client";

import { motion } from "framer-motion";

interface MetricBarProps {
  label: string;
  value: number;
  color: string;
  meta: string;
}

function MetricBar({ label, value, color, meta }: MetricBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-medium text-(--foreground)">
            {label}
          </p>
          <p className="text-[10px] sm:text-xs text-(--muted)">{meta}</p>
        </div>
        <span className="text-xs sm:text-sm font-semibold text-(--foreground)">
          {value}%
        </span>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-slate-200/70">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function MarketingMetrics() {
  const metrics = [
    {
      label: "Client Retention Rate",
      value: 96,
      color: "#6366f1",
      meta: "43 of 47 clients returned or referred",
    },
    {
      label: "On-Time Project Delivery",
      value: 94,
      color: "#8b5cf6",
      meta: "Across 47+ projects shipped",
    },
    {
      label: "Avg. Conversion Rate Lift",
      value: 74,
      color: "#06b6d4",
      meta: "avg. across 12 funnel builds",
    },
    {
      label: "Full-Funnel Attribution Setup",
      value: 91,
      color: "#f59e0b",
      meta: "of projects fully attributed within 30 days",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="h-full rounded-2xl border border-white/30 bg-white/55 p-5 md:p-6 backdrop-blur-sm"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-sm font-semibold text-(--foreground)">
            Performance Snapshot
          </h1>
          <p className="mt-1 text-xs text-(--muted)">
            Build systems. Track growth. Improve outcomes.
          </p>
        </div>

        <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] sm:text-xs font-medium text-emerald-700">
          4.9 / 5 avg. rating
        </div>
      </div>

      <div className="space-y-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <MetricBar {...metric} />
          </motion.div>
        ))}
      </div>

      <div className="mt-5 border-t border-white/30 pt-4 text-xs text-(--muted)">
        <span className="font-semibold text-(--foreground)">47+ projects</span>{" "}
        across real estate, SaaS &amp; personal brand — 0 failed launches
      </div>
    </motion.div>
  );
}