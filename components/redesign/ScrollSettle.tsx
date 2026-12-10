"use client";

import { useEffect } from "react";

/**
 * When the visitor stops scrolling inside a story, glide to the nearest screen
 * in the direction they were going. Replaces CSS scroll-snap, which only helped
 * when you happened to stop close to a screen.
 */
export default function ScrollSettle() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastY = window.scrollY;
    let dir = 0;
    let touching = false;
    let gliding = false;

    const points = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-snap]"))
        .map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY))
        .sort((a, b) => a - b);

    const settle = () => {
      if (touching) return;
      const y = window.scrollY;
      const pts = points();
      const next = pts.find((p) => p > y + 2);
      const prev = [...pts].reverse().find((p) => p <= y + 2);
      if (prev === undefined || next === undefined) return;
      const gap = next - prev;
      // Only between two screens of the same story, not across ordinary sections.
      if (gap > window.innerHeight * 2) return;
      const frac = (y - prev) / gap;
      if (frac < 0.02 || frac > 0.98) return;
      const target = dir >= 0 ? (frac > 0.15 ? next : prev) : frac < 0.85 ? prev : next;
      gliding = true;
      window.scrollTo({ top: target, behavior: "smooth" });
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (!gliding && Math.abs(y - lastY) > 1) dir = Math.sign(y - lastY);
      lastY = y;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (gliding) {
          gliding = false;
          return;
        }
        settle();
      }, 140);
    };
    const onTouchStart = () => {
      touching = true;
      gliding = false;
    };
    const onTouchEnd = () => {
      touching = false;
      clearTimeout(timer);
      timer = setTimeout(settle, 220);
    };
    const onUser = () => {
      gliding = false;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("wheel", onUser, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("wheel", onUser);
    };
  }, []);
  return null;
}
