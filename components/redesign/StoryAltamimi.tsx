"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import s from "./StoryAltamimi.module.css";

/** Fade a layer in over [a,b] and out over [c,d] of the scroll. */
function useWindow(p: MotionValue<number>, a: number, b: number, c: number, d: number) {
  return useTransform(p, [a, b, c, d], [0, 1, 1, 0]);
}

export function WorkCue() {
  return (
    <div className={s.cueWrap}>
      <a href="#work" className={s.cue}>
        See the work
        <span className={s.cueArrow} aria-hidden>↓</span>
      </a>
    </div>
  );
}

const SCENES = 8;
const VH_PER_SCENE = 140;
// Each scene: quick fade in, long hold, quick fade out, no overlap with its neighbours.
const seg = (i: number) => [i / SCENES, (i + 0.18) / SCENES, (i + 0.82) / SCENES, (i + 1) / SCENES] as const;

export default function StoryAltamimi() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const op = (i: number) => {
    const [a, b, c, d] = seg(i);
    return [a - (i === 0 ? 0.02 : 0), i === 0 ? 0 : b, i === SCENES - 1 ? 1 : c, i === SCENES - 1 ? 1.02 : d] as [number, number, number, number];
  };
  const o1 = useWindow(p, ...op(0));
  const o2 = useWindow(p, ...op(1));
  const o3 = useWindow(p, ...op(2));
  const o4 = useWindow(p, ...op(3));
  const o5 = useWindow(p, ...op(4));
  const o6 = useWindow(p, ...op(5));
  const o7 = useWindow(p, ...op(6));
  const o8 = useWindow(p, ...op(7));

  // 1 · title zooms
  const titleScale = useTransform(p, [0, 1 / SCENES], [1, 1.3]);
  // 2 · problem drifts up
  const probY = useTransform(p, [1 / SCENES, 2 / SCENES], [60, -60]);
  // 3 · website tilts into place
  const webRot = useTransform(p, [2 / SCENES, 2.45 / SCENES], [20, 0]);
  const webScale = useTransform(p, [2 / SCENES, 2.45 / SCENES], [0.7, 1]);
  // 4 · ROI calculator slides in from the right
  const roiX = useTransform(p, [3 / SCENES, 3.45 / SCENES], ["-20%", "-50%"]);
  // 5 · CRM rises, reply time drops
  const crmY = useTransform(p, [4 / SCENES, 4.45 / SCENES], ["-30%", "-55%"]);
  // The timer plays on its own (like a video) once the CRM scene settles, so the
  // final value is always visible while the scene holds.
  const replyVal = useMotionValue(240);
  const [reply, setReply] = useState(240);
  const played = useRef(false);
  useMotionValueEvent(replyVal, "change", (v) => setReply(Math.round(v)));
  useMotionValueEvent(p, "change", (v) => {
    const start = (4 + 0.18) / SCENES;
    if (v >= start && v < 5 / SCENES && !played.current) {
      played.current = true;
      animate(replyVal, 2, { duration: 1.8, ease: [0.2, 0.8, 0.2, 1] });
    } else if ((v < 4 / SCENES || v >= 5 / SCENES) && played.current) {
      played.current = false;
      replyVal.set(240);
    }
  });
  // 6 · agent app rises
  const phoneY = useTransform(p, [5 / SCENES, 5.5 / SCENES], ["10%", "-50%"]);
  const phoneRot = useTransform(p, [5 / SCENES, 5.5 / SCENES], [-8, 0]);
  // 7 · everything connects
  const draw = useTransform(p, [6 / SCENES, 6.55 / SCENES], [0, 1]);
  // 8 · results rise
  const resY = useTransform(p, [7 / SCENES, 7.4 / SCENES], [50, 0]);

  return (
    <section id="work" ref={ref} className={s.story} style={{ height: `${SCENES * VH_PER_SCENE}svh` }} aria-label="Case study: Altamimi Real Estate">
      {Array.from({ length: SCENES }, (_, i) => (
        <span
          key={i}
          aria-hidden
          data-snap className={s.snap}
          style={{ top: `calc(${(i + 0.5) / SCENES} * (${SCENES * VH_PER_SCENE}svh - 100svh))` }}
        />
      ))}
      <div className={s.stage}>
        {/* 1 · Title */}
        <motion.div className={s.layer} style={{ opacity: o1, scale: titleScale }}>
          <p className={s.kicker}>Nº 01 · REAL ESTATE · DUBAI</p>
          <h2 className={s.big}>
            Altamimi.
            <br />
            <span className={s.serif} style={{ color: "#F5A97F" }}>One system. Every lead.</span>
          </h2>
        </motion.div>

        {/* 2 · Problem */}
        <motion.div className={s.layer} style={{ opacity: o2, y: probY }}>
          <p className={s.kicker}>WHERE THEY STARTED</p>
          <h2 className={s.big} style={{ fontSize: "clamp(44px,7vw,110px)" }}>
            5 lead sources.
            <br />
            <span style={{ color: "#86868B" }}>0 connected.</span>
          </h2>
          <p className={s.sub}>Leads arrived from ads, WhatsApp, calls and email. They sat for hours, and some were never answered.</p>
        </motion.div>

        {/* 3 · Website: conversion */}
        <motion.div className={s.layer} style={{ opacity: o3 }}>
          <motion.div className={s.device} style={{ x: "-50%", y: "-60%", scale: webScale, rotateX: webRot, transformPerspective: 1400 }}>
            <Image src="/case-studies/altamimi-website.jpg" alt="The Altamimi website" fill sizes="(max-width: 1100px) 78vw, 1100px" style={{ objectPosition: "50% 0%" }} />
          </motion.div>
          <div className={s.caption}>
            <span className={s.url}>altamimirealestate.com</span>
            <br />
            A website built to turn visitors into enquiries.
            <div className={s.points}>
              <span className={s.point}>Enquiry on every listing</span>
              <span className={s.point}>One tap to WhatsApp</span>
              <span className={s.point}>Built for Google</span>
            </div>
          </div>
        </motion.div>

        {/* 4 · ROI calculator: the differentiator */}
        <motion.div className={s.layer} style={{ opacity: o4 }}>
          <motion.div className={s.device} style={{ x: roiX, y: "-60%" }}>
            <Image src="/case-studies/altamimi-roi.jpg" alt="The investor ROI calculator" fill sizes="(max-width: 1100px) 78vw, 1100px" style={{ objectPosition: "50% 0%" }} />
          </motion.div>
          <div className={s.caption}>
            <span className={s.url}>roi.altamimirealestate.com</span>
            <br />
            An investor tool no other brokerage has.
            <span className={s.capSub}>Investors calculate their return in Dubai, then leave their details to get the full report.</span>
          </div>
        </motion.div>

        {/* 5 · CRM */}
        <motion.div className={s.layer} style={{ opacity: o5 }}>
          <motion.div className={s.device} style={{ x: "-50%", y: crmY }}>
            <Image src="/case-studies/altamimi-crm.jpg" alt="The Altamimi CRM dashboard, shown with sample data" fill sizes="(max-width: 1100px) 78vw, 1100px" style={{ objectPosition: "50% 0%" }} />
            <span className={s.sample}>Sample data</span>
          </motion.div>
          <div className={s.badge}>
            <div className={s.badgeLabel}>LEAD REPLY TIME</div>
            <div className={s.badgeValue} style={{ color: reply > 60 ? "#F87171" : "#34D399" }}>
              {reply >= 60 ? `${(reply / 60).toFixed(1)} h` : `${reply} min`}
            </div>
          </div>
          <div className={s.caption}>
            One CRM. Every lead in one inbox.
            <span className={s.capSub}>Routed to the right agent automatically, with follow-ups that never get forgotten.</span>
          </div>
        </motion.div>

        {/* 6 · Agent app */}
        <motion.div className={s.layer} style={{ opacity: o6 }}>
          <motion.div className={s.phone} style={{ x: "-50%", y: phoneY, rotate: phoneRot, width: "min(22vw, 260px)" }}>
            <Image src="/case-studies/altamimi-agent-app.jpg" alt="The Altamimi agent app, shown with sample data" fill sizes="260px" />
            <span className={`${s.sample} ${s.sampleSm}`}>Sample data</span>
          </motion.div>
          <div className={s.caption}>
            An app for every agent.
            <span className={s.capSub}>New lead? It&apos;s on their phone in seconds, ready to call or WhatsApp.</span>
          </div>
        </motion.div>

        {/* 7 · All connected */}
        <motion.div className={s.layer} style={{ opacity: o7 }}>
          <p className={s.kicker}>HOW IT WORKS TOGETHER</p>
          <h2 className={s.big} style={{ fontSize: "clamp(34px,5vw,72px)" }}>
            All connected to <span className={s.serif} style={{ color: "#F5A97F" }}>one database.</span>
          </h2>
          <div className={s.map}>
            <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden>
              {[
                "M150 110 C 330 110, 330 250, 500 250",
                "M150 390 C 330 390, 330 250, 500 250",
                "M500 250 C 670 250, 670 110, 850 110",
                "M500 250 C 670 250, 670 390, 850 390",
              ].map((d) => (
                <g key={d}>
                  <motion.path d={d} fill="none" stroke="#F5A97F55" strokeWidth={2} style={{ pathLength: draw }} />
                  <motion.path d={d} fill="none" stroke="#F5A97F" strokeWidth={2.5} className={s.flow} style={{ opacity: draw }} />
                </g>
              ))}
            </svg>
            <div className={s.node} style={{ left: "15%", top: "22%" }}><span className={s.nodeTitle}>Website</span><span className={s.nodeSub}>Enquiries</span></div>
            <div className={s.node} style={{ left: "15%", top: "78%" }}><span className={s.nodeTitle}>ROI calculator</span><span className={s.nodeSub}>Investor leads</span></div>
            <div className={`${s.node} ${s.core}`} style={{ left: "50%", top: "50%" }}><span className={s.nodeTitle}>One database</span><span className={s.nodeSub}>Every lead, one record</span></div>
            <div className={s.node} style={{ left: "85%", top: "22%" }}><span className={s.nodeTitle}>CRM</span><span className={s.nodeSub}>Routing + follow-ups</span></div>
            <div className={s.node} style={{ left: "85%", top: "78%" }}><span className={s.nodeTitle}>Agent app</span><span className={s.nodeSub}>Instant alerts</span></div>
          </div>
          <p className={s.sub}>Lead generation and automation, end to end. Ads and WhatsApp feed in, nothing gets lost.</p>
        </motion.div>

        {/* 8 · Results */}
        <motion.div className={s.layer} style={{ opacity: o8, y: resY }}>
          <p className={s.kicker}>THE RESULT</p>
          <h2 className={s.big} style={{ fontSize: "clamp(40px,6vw,90px)" }}>
            More leads. Faster replies. <span className={s.serif}>More deals.</span>
          </h2>
          <div className={s.stats}>
            <div><div className={s.stat}>5 → 1</div><div className={s.statLabel}>Lead sources, one inbox</div></div>
            <div><div className={s.stat}>−89%</div><div className={s.statLabel}>Lead reply time</div></div>
            <div><div className={s.stat}>3×</div><div className={s.statLabel}>Output per agent</div></div>
          </div>
          <a className={s.live} href="https://altamimirealestate.com" target="_blank" rel="noopener noreferrer">
            See it live ↗
          </a>
        </motion.div>

        <div className={s.progress} aria-hidden>
          <motion.div className={s.progressBar} style={{ scaleX: p }} />
        </div>
      </div>
    </section>
  );
}
