"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STACK, STACK_PHONE } from "./stack";

const PHONE_QUERY = "(max-width: 640px)";
const subscribePhone = (cb: () => void) => {
  const m = window.matchMedia(PHONE_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const usePhone = () => useSyncExternalStore(subscribePhone, () => window.matchMedia(PHONE_QUERY).matches, () => false);
import Availability from "./Availability";
import s from "./StackHero.module.css";

type Pointer = { x: number; y: number; w: number; h: number; on: boolean };

const RADIUS = 220;

export default function StackHero() {
  const frame = useRef<number | null>(null);
  const [p, setP] = useState<Pointer>({ x: -999, y: -999, w: 1440, h: 900, on: false });

  const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const next = { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height, on: true };
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setP(next));
  }, []);

  // Scroll film: the hero fades, the logos gather into the centre and become the intro.
  const wrap = useRef<HTMLElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const gather = useTransform(sp, [0.04, 0.42], [0, 1]);
  const logoFade = useTransform(sp, [0.3, 0.44], [1, 0]);
  const heroOut = useTransform(sp, [0, 0.16], [1, 0]);
  const heroY = useTransform(sp, [0, 0.16], [0, -80]);
  const photoScale = useTransform(sp, [0.36, 0.5], [0, 1]);
  const l1 = useTransform(sp, [0.4, 0.5], [0, 1]);
  const l2 = useTransform(sp, [0.5, 0.6], [0, 1]);
  const l3 = useTransform(sp, [0.6, 0.7], [0, 1]);
  const l4 = useTransform(sp, [0.7, 0.78], [0, 1]);
  const y1 = useTransform(l1, [0, 1], [30, 0]);
  const y2 = useTransform(l2, [0, 1], [30, 0]);
  const y3 = useTransform(l3, [0, 1], [30, 0]);
  const y4 = useTransform(l4, [0, 1], [30, 0]);
  const st1 = { opacity: l1, y: y1 }, st2 = { opacity: l2, y: y2 }, st3 = { opacity: l3, y: y3 }, st4 = { opacity: l4, y: y4 };
  const workCue = useTransform(sp, [0.8, 0.9], [0, 1]);
  const workCueY = useTransform(workCue, [0, 1], [24, 0]);
  const interactive = useTransform(sp, (v) => (v < 0.05 ? "auto" : "none"));

  // The availability line leaves the hero and docks under the "Mehdi." wordmark.
  const brandRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [dock, setDock] = useState({ from: 0, to: 0 });
  const phone = usePhone();
  const tools = phone ? STACK_PHONE : STACK;
  useLayoutEffect(() => {
    const measure = () => {
      const hero = heroRef.current?.getBoundingClientRect();
      const slot = slotRef.current?.getBoundingClientRect();
      const brand = brandRef.current?.getBoundingClientRect();
      if (!hero || !slot || !brand) return;
      setDock({ from: slot.top - hero.top, to: brand.bottom - hero.top + 14 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const capY = useTransform(sp, [0.04, 0.22], [dock.from, dock.to]);
  const capScale = useTransform(sp, [0.04, 0.22], [1, 0.88]);

  return (
    <section id="top" ref={wrap} className={s.film} aria-label="Introduction">
      <span aria-hidden data-snap className={s.snap} style={{ top: 0 }} />
      <span aria-hidden data-snap className={s.snap} style={{ top: "calc(0.9 * 200svh)" }} />
    <div ref={heroRef} className={s.hero} onMouseMove={onMove} onMouseLeave={() => setP((v) => ({ ...v, on: false }))}>
      <div aria-hidden className={s.spot} style={{ left: p.x, top: p.y, opacity: p.on ? 1 : 0 }} />

      <motion.div aria-hidden className={s.field} style={{ ["--g" as string]: gather, ["--f" as string]: logoFade, pointerEvents: interactive } as never}>
        {tools.map((item, i) => {
          const px = (item.x / 100) * p.w;
          const py = (item.y / 100) * p.h;
          const dx = px - p.x;
          const dy = py - p.y;
          const d = Math.hypot(dx, dy) || 1;
          const k = p.on && d < RADIUS ? 1 - d / RADIUS : 0;
          const push = k * 80 * item.depth;
          const parX = p.on ? (p.x / p.w - 0.5) * -28 * item.depth : 0;
          const parY = p.on ? (p.y / p.h - 0.5) * -28 * item.depth : 0;
          const size = item.size;
          return (
            <div key={item.name} className={s.pos} style={{ left: `${item.x}%`, top: `${item.y}%`, animationDelay: `${0.4 + i * 0.06}s` }}>
              <div className={s.gather} style={{ ["--x" as string]: item.x, ["--y" as string]: item.y } as React.CSSProperties}>
              <div className={s.float} style={{ animationDuration: `${6 + (i % 5)}s`, animationDelay: `${-i}s` }}>
                <div
                  className={s.tile}
                  title={item.name}
                  style={{
                    width: size,
                    height: size,
                    // Soft grey by default; real colours return as the cursor gets close.
                    filter: `grayscale(${Math.max(0, 1 - k * 1.8).toFixed(2)}) opacity(${(0.42 + 0.58 * Math.min(1, k * 1.6)).toFixed(2)})`,
                    transform: `translate(-50%,-50%) translate(${(dx / d) * push + parX}px, ${(dy / d) * push + parY}px) rotate(${item.rot * (1 - k)}deg) scale(${1 + k * 0.3})`,
                  }}
                >
                  {item.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.logo} alt="" width={size} height={size} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  ) : (
                    <span className={s.mono} style={{ background: item.color, fontSize: Math.round(size * 0.3) }}>
                      {item.mono}
                    </span>
                  )}
                </div>
              </div>
              </div>
            </div>
          );
        })}
      </motion.div>

      <motion.div ref={brandRef} className={s.brand} style={{ opacity: 1 }}>Mehdi<span className={s.brandDot}>.</span></motion.div>
      <motion.div className={s.capFloat} style={{ y: capY, scale: capScale, opacity: dock.to ? 1 : 0 }}>
        <Availability className={s.in} />
      </motion.div>

      <motion.div className={s.main} style={{ opacity: heroOut, y: heroY }}>
        <div className={s.halo} />
        <div ref={slotRef} className={s.capSlot} aria-hidden />
        <h1 className={`${s.in} ${s.title}`} style={{ animationDelay: ".1s" }}>
          Built to <span className={s.accent}>sell.</span>
        </h1>
        <p className={`${s.in} ${s.sub}`} style={{ animationDelay: ".2s" }}>
          Websites, apps and growth systems by Mehdi. Designed in Dubai. Engineered to bring customers.
        </p>
        <div className={`${s.in} ${s.ctas}`} style={{ animationDelay: ".3s" }}>
          <MagneticLink href="#contact" className={s.primary}>
            Start a project <span className={s.arrow}>→</span>
          </MagneticLink>
          <a href="#work" className={s.link}>
            See the work <span className={s.arrowDown}>↓</span>
          </a>
        </div>
      </motion.div>

      <motion.button
        type="button"
        className={`${s.cue} ${s.cueBtn}`}
        style={{ opacity: heroOut }}
        aria-label="Scroll to explore"
        onClick={() => window.scrollBy({ top: window.innerHeight * 1.1, behavior: "smooth" })}
      >
        <ScrollButton label="Scroll" />
      </motion.button>

      <div id="about" className={s.intro}>
        <motion.p className={`${s.introLine} ${s.hi}`} style={st1}>
          Hi, I&apos;m
          <motion.span className={s.photo} style={{ scale: photoScale }}>
            <Image src="/mehdi.jpg" alt="Mehdi" fill sizes="160px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
          </motion.span>
          <span className={s.name}>
            Mehdi<span className={s.brandDot}>.</span>
          </span>
        </motion.p>
        <motion.p className={`${s.introLine} ${s.grey}`} style={st2}>I design it. I build it.</motion.p>
        <motion.p className={s.introLine} style={st3}>Then I make sure it sells.</motion.p>
        <motion.div className={s.facts} style={st4}>
          <span className={s.fact}>Developer + marketer</span>
          <span className={s.fact}>Based in Dubai</span>
          <span className={s.fact}>Websites, apps, ads and AI</span>
        </motion.div>
      </div>
      <motion.a
        href="#work"
        className={s.workCue}
        style={{ opacity: workCue, y: workCueY, pointerEvents: useTransform(workCue, (v) => (v > 0.5 ? "auto" : "none")) }}
      >
        <ScrollButton label="See the work" />
        <span className={s.srOnly}>See the work</span>
      </motion.a>
    </div>
    </section>
  );
}


function MagneticLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <a
      href={href}
      className={className}
      style={{ transform: `translate(${t.x}px, ${t.y}px)` }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setT({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
    >
      {children}
    </a>
  );
}

/** Magnetic round arrow button with a soft pulse ring and a small label. */
function ScrollButton({ label }: { label: string }) {
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <span
      className={s.sb}
      aria-hidden
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setT({ x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
    >
      <span className={s.sbCircle} style={{ transform: `translate(${t.x}px, ${t.y}px)` }}>
        <span className={s.sbPulse} />
        <span className={s.sbArrow}>↓</span>
      </span>
      <span className={s.sbLabel}>{label}</span>
    </span>
  );
}
