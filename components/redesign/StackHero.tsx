"use client";

import { useCallback, useRef, useState } from "react";
import { STACK } from "./stack";
import { AVAILABILITY } from "./availability";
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

  return (
    <section className={s.hero} onMouseMove={onMove} onMouseLeave={() => setP((v) => ({ ...v, on: false }))}>
      <div aria-hidden className={s.spot} style={{ left: p.x, top: p.y, opacity: p.on ? 1 : 0 }} />

      <div aria-hidden className={s.field}>
        {STACK.map((item, i) => {
          const px = (item.x / 100) * p.w;
          const py = (item.y / 100) * p.h;
          const dx = px - p.x;
          const dy = py - p.y;
          const d = Math.hypot(dx, dy) || 1;
          const k = p.on && d < RADIUS ? 1 - d / RADIUS : 0;
          const push = k * 80 * item.depth;
          const parX = p.on ? (p.x / p.w - 0.5) * -28 * item.depth : 0;
          const parY = p.on ? (p.y / p.h - 0.5) * -28 * item.depth : 0;
          const size = Math.round(68 * item.depth);
          return (
            <div key={item.name} className={s.pos} style={{ left: `${item.x}%`, top: `${item.y}%`, animationDelay: `${0.4 + i * 0.06}s` }}>
              <div className={s.float} style={{ animationDuration: `${6 + (i % 5)}s`, animationDelay: `${-i}s` }}>
                <div
                  className={s.tile}
                  title={item.name}
                  style={{
                    width: size,
                    height: size,
                    borderRadius: Math.round(20 * item.depth),
                    opacity: k > 0 || item.depth >= 0.85 ? 1 : 0.7,
                    borderColor: k > 0 ? item.color : "#fff",
                    boxShadow: k > 0 ? `0 20px 44px -12px ${item.color}99` : "0 14px 30px -16px #00000040",
                    transform: `translate(-50%,-50%) translate(${(dx / d) * push + parX}px, ${(dy / d) * push + parY}px) scale(${1 + k * 0.3})`,
                  }}
                >
                  {item.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.logo} alt="" width={size * 0.55} height={size * 0.55} />
                  ) : (
                    <span className={s.mono} style={{ background: item.color, fontSize: Math.round(15 * item.depth) }}>
                      {item.mono}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={s.brand}>Mehdi.</div>

      <div className={s.main}>
        <div className={s.halo} />
        <Capacity />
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
          <a href="#case-studies" className={s.link}>
            Browse the collection <span className={s.arrowDown}>↓</span>
          </a>
        </div>
      </div>

      <div aria-hidden className={s.cue}>
        <span>SCROLL</span>
        <span className={s.cueLine} />
      </div>
    </section>
  );
}

function Capacity() {
  const load = Math.min(100, Math.max(0, AVAILABILITY.load));
  const busy = load >= 70;
  const color = busy ? "#F59E0B" : "#16A34A";
  const label = busy ? "Limited availability" : "Available for new projects";
  return (
    <div className={`${s.in} ${s.capacity}`} role="status" aria-label={`${label}, schedule ${load}% booked`}>
      <div className={s.capRow}>
        <span className={s.dot} style={{ background: color }} />
        <span className={s.capText}>{label}</span>
      </div>
      <div className={s.capMeter} aria-hidden>
        <span className={s.track}>
          <span className={s.bar} style={{ width: `${load}%`, background: color }} />
        </span>
        <span className={s.capNote}>{load}% booked</span>
      </div>
    </div>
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
