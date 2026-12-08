"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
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

export default function StoryAltamimi() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Scene 1 · title
  const t1 = useWindow(p, -0.01, 0.0, 0.08, 0.13);
  const t1Scale = useTransform(p, [0, 0.13], [1, 1.35]);

  // Scene 2 · the problem (old score 34)
  const t2 = useWindow(p, 0.12, 0.17, 0.26, 0.31);
  const t2Y = useTransform(p, [0.12, 0.31], [60, -60]);

  // Scene 3 · new website + score climbs to 99
  const t3 = useWindow(p, 0.3, 0.36, 0.5, 0.55);
  const devScale = useTransform(p, [0.3, 0.42], [0.62, 1]);
  const devRot = useTransform(p, [0.3, 0.42], [18, 0]);
  const scoreVal = useTransform(p, [0.34, 0.48], [34, 99]);
  const [score, setScore] = useState(34);
  useMotionValueEvent(scoreVal, "change", (v) => setScore(Math.round(v)));
  const scoreColor = useTransform(scoreVal, [34, 70, 99], ["#F87171", "#FBBF24", "#34D399"]);

  // Scene 4 · CRM, lead reply time 4h → 2 min
  const t4 = useWindow(p, 0.54, 0.6, 0.7, 0.75);
  const crmY = useTransform(p, [0.54, 0.62], ["30%", "0%"]);
  const replyVal = useTransform(p, [0.57, 0.7], [240, 2]);
  const [reply, setReply] = useState(240);
  useMotionValueEvent(replyVal, "change", (v) => setReply(Math.round(v)));

  // Scene 5 · ROI calculator + agent app
  const t5 = useWindow(p, 0.74, 0.79, 0.86, 0.9);
  const roiX = useTransform(p, [0.74, 0.82], ["-70%", "-62%"]);
  const phoneY = useTransform(p, [0.74, 0.84], ["40%", "-50%"]);

  // Scene 6 · results
  const t6 = useWindow(p, 0.89, 0.94, 1.01, 1.02);
  const t6Y = useTransform(p, [0.89, 0.96], [50, 0]);

  return (
    <section id="work" ref={ref} className={s.story} aria-label="Case study: Altamimi Real Estate">
      <div className={s.stage}>
        {/* 1 */}
        <motion.div className={s.layer} style={{ opacity: t1, scale: t1Scale }}>
          <p className={s.kicker}>Nº 01 · REAL ESTATE · DUBAI</p>
          <h2 className={s.big}>
            Altamimi.
            <br />
            <span className={s.serif} style={{ color: "#F5A97F" }}>A brokerage, rebuilt.</span>
          </h2>
        </motion.div>

        {/* 2 */}
        <motion.div className={s.layer} style={{ opacity: t2, y: t2Y }}>
          <p className={s.kicker}>WHERE THEY STARTED</p>
          <div className={s.score} style={{ color: "#F87171" }}>34</div>
          <p className={s.sub}>Their old site scored 34 out of 100 for speed. Leads came in from five places and waited hours for a reply.</p>
        </motion.div>

        {/* 3 */}
        <motion.div className={s.layer} style={{ opacity: t3 }}>
          <motion.div className={s.device} style={{ x: "-50%", y: "-55%", scale: devScale, rotateX: devRot, transformPerspective: 1400 }}>
            <Image src="/case-studies/altamimi-listing.png" alt="The new Altamimi website" fill sizes="(max-width: 1100px) 78vw, 1100px" />
          </motion.div>
          <div className={s.badge}>
            <div className={s.badgeLabel}>PAGESPEED</div>
            <motion.div className={s.badgeValue} style={{ color: scoreColor }}>{score}</motion.div>
          </div>
          <p className={s.caption}>
            A new website, built for speed.
            <span className={s.capSub}>Next.js listing platform with SEO built in.</span>
          </p>
        </motion.div>

        {/* 4 */}
        <motion.div className={s.layer} style={{ opacity: t4 }}>
          <motion.div className={s.device} style={{ x: "-50%", y: crmY, top: "8vh" }}>
            <Image src="/case-studies/altamimi-crm.png" alt="The Altamimi CRM dashboard" fill sizes="(max-width: 1100px) 78vw, 1100px" />
          </motion.div>
          <div className={s.badge}>
            <div className={s.badgeLabel}>LEAD REPLY TIME</div>
            <div className={s.badgeValue} style={{ color: reply > 60 ? "#F87171" : "#34D399" }}>
              {reply >= 60 ? `${(reply / 60).toFixed(1)} h` : `${reply} min`}
            </div>
          </div>
          <p className={s.caption}>
            One CRM. Every lead routed instantly.
            <span className={s.capSub}>Meta Ads, WhatsApp and email in a single inbox.</span>
          </p>
        </motion.div>

        {/* 5 */}
        <motion.div className={s.layer} style={{ opacity: t5 }}>
          <motion.div className={s.device} style={{ x: roiX, y: "-55%", width: "min(62vw, 880px)" }}>
            <Image src="/case-studies/altamimi-roi.png" alt="The investor ROI calculator" fill sizes="(max-width: 880px) 62vw, 880px" />
          </motion.div>
          <motion.div className={s.phone} style={{ x: "90%", y: phoneY }}>
            <Image src="/case-studies/altamimi-mobile.png" alt="The agent mobile app" fill sizes="230px" />
          </motion.div>
          <p className={s.caption}>
            An ROI calculator for investors. An app for agents.
            <span className={s.capSub}>Tools that bring leads in, and help close them.</span>
          </p>
        </motion.div>

        {/* 6 */}
        <motion.div className={s.layer} style={{ opacity: t6, y: t6Y }}>
          <p className={s.kicker}>THE RESULT</p>
          <h2 className={s.big} style={{ fontSize: "clamp(40px,6vw,90px)" }}>
            Faster site. Faster replies. <span className={s.serif}>More deals.</span>
          </h2>
          <div className={s.stats}>
            <div><div className={s.stat}>34 → 99</div><div className={s.statLabel}>PageSpeed score</div></div>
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
