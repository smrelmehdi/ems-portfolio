"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { SELECTION_KEY, SERVICES, type Service } from "./services";
import s from "./ServicesBuilder.module.css";

const CORE = { x: 300, y: 210 };
const curve = (n: Service["node"]) => `M${n.x} ${n.y} C ${(n.x + CORE.x) / 2} ${n.y}, ${(n.x + CORE.x) / 2} ${CORE.y}, ${CORE.x} ${CORE.y}`;

export default function ServicesBuilder() {
  const [picked, setPicked] = useState<Service["id"][]>(["website", "leads"]);
  const chosen = useMemo(() => SERVICES.filter((x) => picked.includes(x.id)), [picked]);
  const priced = chosen.every((x) => x.priceFrom !== null);
  const sum = chosen.reduce((a, x) => a + (x.priceFrom ?? 0), 0);

  // Animated total
  const mv = useMotionValue(sum);
  const [shown, setShown] = useState(sum);
  useMotionValueEvent(mv, "change", (v) => setShown(Math.round(v)));
  useEffect(() => {
    const c = animate(mv, sum, { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] });
    return () => c.stop();
  }, [sum, mv]);

  const toggle = (id: Service["id"]) => setPicked((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const hasLeads = picked.includes("leads");

  const start = () => {
    try {
      sessionStorage.setItem(SELECTION_KEY, JSON.stringify(picked));
    } catch {
      /* storage may be unavailable */
    }
  };

  return (
    <section id="services" className={s.section}>
      <div className={s.wrap}>
        <div className={s.head}>
          <p className={s.kicker}>SERVICES</p>
          <h2 className={s.title}>
            Build <span className={s.serif}>your</span> system.
          </h2>
          <p className={s.sub}>Switch on what your business needs. Watch it connect, see where the price starts.</p>
        </div>

        <div className={s.grid}>
          <div className={s.tiles}>
            {SERVICES.map((x) => {
              const on = picked.includes(x.id);
              return (
                <motion.button
                  key={x.id}
                  type="button"
                  layout
                  aria-pressed={on}
                  onClick={() => toggle(x.id)}
                  className={`${s.tile} ${on ? s.on : ""}`}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className={s.tileTop}>
                    <span className={s.tileName}>{x.name}</span>
                    <span className={`${s.toggle} ${on ? s.toggleOn : ""}`} aria-hidden>
                      <span className={s.knob} />
                    </span>
                  </span>
                  <span className={s.tileLine}>{x.line}</span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.ul
                        className={s.includes}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {x.includes.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                  {x.priceFrom !== null && (
                    <span className={s.price}>
                      From <b>{x.priceFrom.toLocaleString("en-US")} AED</b>
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className={s.panel}>
            <div className={s.map} aria-hidden>
              <svg viewBox="0 0 600 420" preserveAspectRatio="none">
                <AnimatePresence>
                  {chosen.map((x) => (
                    <motion.g key={x.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <motion.path
                        d={curve(x.node)}
                        fill="none"
                        stroke="#F5A97F66"
                        strokeWidth={2}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                      <path d={curve(x.node)} fill="none" stroke="#BF4800" strokeWidth={2.5} className={s.flow} />
                    </motion.g>
                  ))}
                </AnimatePresence>
              </svg>
              <AnimatePresence>
                {chosen.map((x) => (
                  <motion.div
                    key={x.id}
                    className={s.node}
                    style={{ left: `${(x.node.x / 600) * 100}%`, top: `${(x.node.y / 420) * 100}%` }}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.4 }}
                    transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  >
                    {x.name}
                  </motion.div>
                ))}
              </AnimatePresence>
              <motion.div
                className={s.core}
                key={hasLeads ? "db" : "biz"}
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                style={{
                  background: hasLeads ? "linear-gradient(135deg,#F5A97F,#BF4800)" : "#F5F5F7",
                  color: "#1D1D1F",
                  boxShadow: hasLeads ? "0 0 60px -10px #F5A97F" : "inset 0 0 0 1.5px #00000014",
                }}
              >
                {hasLeads ? "One database" : "Your business"}
                <span className={s.coreSub}>{chosen.length === 0 ? "Pick a service" : `${chosen.length} connected`}</span>
              </motion.div>
            </div>

            <div className={s.foot}>
              <div className={s.total}>
                <span className={s.totalLabel}>{chosen.length === 0 ? "Nothing selected yet" : "Your system starts from"}</span>
                <span className={s.totalValue}>
                  {chosen.length === 0 ? "—" : priced ? `${shown.toLocaleString("en-US")} AED` : "Fixed quote after a short brief"}
                </span>
              </div>
              <a href="#contact" onClick={start} className={`${s.cta} ${chosen.length === 0 ? s.ctaOff : ""}`}>
                Start this project →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
