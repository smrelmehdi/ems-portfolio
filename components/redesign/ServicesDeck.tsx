"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SELECTION_KEY, SERVICES, type Service } from "./services";
import s from "./ServicesDeck.module.css";

const THEMES: Record<Service["id"], { bg: string; fg: string; dark?: boolean; badge?: string }> = {
  website: { bg: "#FFF1E8", fg: "#1D1D1F" },
  leads: { bg: "#1D1D1F", fg: "#F5F5F7", dark: true, badge: "MOST CHOSEN" },
  app: { bg: "#E6F4F1", fg: "#0B1F1C" },
  growth: { bg: "#F1ECFF", fg: "#1D1D1F" },
};

const N = SERVICES.length;

function remember(id: Service["id"]) {
  try {
    sessionStorage.setItem(SELECTION_KEY, JSON.stringify([id]));
  } catch {
    /* storage may be unavailable */
  }
}

function Art({ id }: { id: Service["id"] }) {
  if (id === "website")
    return (
      <>
        <div className={s.browser}>
          <div className={s.bar}><i /><i /><i /></div>
          <div className={s.page}>
            <div className={s.sk} style={{ width: "40%" }} />
            <div className={s.sk} style={{ width: "90%", height: 22 }} />
            <div className={s.sk} style={{ width: "70%" }} />
            <span className={s.btn}>Get a quote</span>
          </div>
        </div>
        <div className={s.toast}><span />New enquiry</div>
      </>
    );
  if (id === "leads")
    return (
      <>
        <div className={s.sources}>
          {["Meta Ads", "WhatsApp", "Website", "Calls"].map((x) => <span key={x} className={s.src}>{x}</span>)}
        </div>
        {[24, 40, 56, 72].map((top, i) => (
          <span key={top}>
            <span className={s.flowLine} style={{ top: `${top}%` }} />
            <span className={s.dot} style={{ top: `calc(${top}% - 5px)`, animationDelay: `${i * 0.55}s` }} />
          </span>
        ))}
        <div className={s.inbox}><span className={s.inboxN}>1</span>inbox</div>
      </>
    );
  if (id === "app")
    return (
      <div className={s.phone}>
        <div className={s.phoneScreen}>
          <div className={s.phoneTop}><i /></div>
          <div className={s.appCard} />
          <div className={s.appCard} style={{ height: 70 }} />
          <div className={s.appCard} />
          <div className={s.notif}>New lead · tap to call</div>
        </div>
      </div>
    );
  return (
    <>
    <div className={s.chartTag}>+ more leads</div>
    <div className={s.chart}>
      {[30, 45, 40, 62, 78, 100].map((h, i) => (
        <span key={i} className={s.col} style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />
      ))}
    </div>
    </>
  );
}

function Card({ svc, i, p }: { svc: Service; i: number; p: MotionValue<number> }) {
  const t = THEMES[svc.id];
  // Card i slides up over [ (i-1)/N , i/N ], then sinks back as later cards cover it.
  const y = useTransform(p, i === 0 ? [0, 1] : [(i - 1) / N, (i - 0.25) / N], i === 0 ? ["0%", "0%"] : ["110%", "0%"]);
  const last = i === N - 1;
  const covered = useTransform(p, last ? [0, 1] : [i / N, (N - 0.25) / N], last ? [0, 0] : [0, N - 1 - i]);
  const scale = useTransform(covered, (c) => 1 - c * 0.05);
  const lift = useTransform(covered, (c) => `${-c * 3.5}%`);
  const dim = useTransform(covered, (c) => `brightness(${1 - Math.min(c, 1) * 0.12})`);
  return (
    <motion.article
      className={`${s.card} ${t.dark ? s.dark : ""}`}
      style={{ y, background: t.bg, color: t.fg, zIndex: i + 1 }}
      aria-label={svc.name}
    >
      <span className={s.ghost} aria-hidden>0{i + 1}</span>
      <motion.div className={s.text} style={{ scale, y: lift, filter: dim }}>
        <div className={s.top}>
          <span className={s.num}>0{i + 1} / 0{N}</span>
          {t.badge && <span className={s.badge}>{t.badge}</span>}
        </div>
        <h3 className={s.name}>{svc.name}</h3>
        <p className={s.line}>{svc.line}</p>
        <ul className={s.includes}>
          {svc.includes.map((x) => <li key={x}>{x}</li>)}
        </ul>
        <div className={s.foot}>
          <a href="#contact" className={s.cta} onClick={() => remember(svc.id)}>Start with this →</a>
          {svc.priceFrom !== null && (
            <span className={s.price}>From <b>{svc.priceFrom.toLocaleString("en-US")} AED</b></span>
          )}
        </div>
      </motion.div>
      <motion.div className={`${s.art} ${t.dark ? s.artDark : s.artLight}`} aria-hidden style={{ scale, y: lift, filter: dim }}>
        <Art id={svc.id} />
      </motion.div>
    </motion.article>
  );
}

export default function ServicesDeck() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="services" ref={ref} className={s.section} style={{ height: `${(N + 0.6) * 100}svh` }}>
      {SERVICES.map((x, i) => (
        <span key={x.id} aria-hidden className={s.snap} style={{ top: `calc(${i / N} * ${(N - 0.4) * 100}svh)` }} />
      ))}
      <div className={s.stage}>
        <div className={s.head}>
          <p className={s.kicker}>SERVICES</p>
          <h2 className={s.title}>
            What I can build <span className={s.serif}>for you.</span>
          </h2>
        </div>
        <div className={s.deck}>
          {SERVICES.map((svc, i) => <Card key={svc.id} svc={svc} i={i} p={p} />)}
        </div>
      </div>
    </section>
  );
}
