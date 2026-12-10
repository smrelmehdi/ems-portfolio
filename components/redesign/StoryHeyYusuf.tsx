"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import s from "./StoryHeyYusuf.module.css";

const SCENES = 5;
const VH_PER_SCENE = 130;
const APP_STORE = "https://apps.apple.com/app/heyyusuf-learn-arabic/id6807845828";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.heylanguages.heyyusuf";

/** 0 → 1 → 0 over scene i: quick in, long hold, quick out. The last scene stays. */
function useScene(p: MotionValue<number>, i: number) {
  const a = i / SCENES, b = (i + 0.18) / SCENES, c = (i + 0.82) / SCENES, d = (i + 1) / SCENES;
  const last = i === SCENES - 1;
  return useTransform(p, [i === 0 ? -0.02 : a, i === 0 ? 0 : b, last ? 1 : c, last ? 1.02 : d], [0, 1, 1, 0]);
}

/** Text slides in from its own side. */
function useSlide(o: MotionValue<number>, side: 1 | -1) {
  return useTransform(o, [0, 1], [side * 40, 0]);
}

export default function StoryHeyYusuf() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const o0 = useScene(p, 0), o1 = useScene(p, 1), o2 = useScene(p, 2), o3 = useScene(p, 3), o4 = useScene(p, 4);
  const x0 = useSlide(o0, -1), x1 = useSlide(o1, 1), x2 = useSlide(o2, -1), x3 = useSlide(o3, 1), x4 = useSlide(o4, -1);

  // The phone rises in once, then stays put while its screens change.
  const phoneY = useTransform(p, [0, 0.12], ["-30%", "-50%"]);
  const phoneRot = useTransform(p, [0, 0.12], [8, 0]);
  const phoneScale = useTransform(p, [0, 0.12, 0.85, 1], [0.86, 1, 1, 0.94]);

  // Screen crossfades: screen k is visible through scene k (screen 3 stays to the end).
  const sc0 = useTransform(p, [0, 0.9 / SCENES, 1.05 / SCENES], [1, 1, 0]);
  const sc1 = useTransform(p, [0.9 / SCENES, 1.05 / SCENES, 1.9 / SCENES, 2.05 / SCENES], [0, 1, 1, 0]);
  const sc2 = useTransform(p, [1.9 / SCENES, 2.05 / SCENES, 2.9 / SCENES, 3.05 / SCENES], [0, 1, 1, 0]);
  const sc3 = useTransform(p, [2.9 / SCENES, 3.05 / SCENES, 3.9 / SCENES, 4.05 / SCENES], [0, 1, 1, 0]);
  const sc4 = useTransform(p, [3.9 / SCENES, 4.05 / SCENES], [0, 1]);

  const shots = [
    { src: "/case-studies/heyyusuf-home.jpg", alt: "HeyYusuf: home screen with Yusuf and the next lesson", o: sc0 },
    { src: "/case-studies/heyyusuf-dialect.jpg", alt: "HeyYusuf: the learner picks one Arabic dialect", o: sc1 },
    { src: "/case-studies/heyyusuf-practice.jpg", alt: "HeyYusuf: practice conversations with Yusuf", o: sc2 },
    { src: "/case-studies/heyyusuf-meet.jpg", alt: "HeyYusuf: a line in Arabic script, transliteration and audio", o: sc3 },
    { src: "/case-studies/heyyusuf-path.jpg", alt: "HeyYusuf: the learning path, unit by unit", o: sc4 },
  ];

  return (
    <section id="heyyusuf" ref={ref} className={s.story} style={{ height: `${SCENES * VH_PER_SCENE}svh` }} aria-label="Case study: HeyYusuf">
      {Array.from({ length: SCENES }, (_, i) => (
        <span key={i} aria-hidden data-snap className={s.snap} style={{ top: `calc(${(i + 0.5) / SCENES} * (${SCENES * VH_PER_SCENE}svh - 100svh))` }} />
      ))}
      <div className={s.stage}>
        <div className={s.glow} aria-hidden />

        <motion.div className={s.phone} style={{ x: "-50%", y: phoneY, rotate: phoneRot, scale: phoneScale }}>
          <div className={s.screen}>
            {shots.map((shot) => (
              <motion.div key={shot.src} className={s.shot} style={{ opacity: shot.o }}>
                <Image src={shot.src} alt={shot.alt} fill sizes="340px" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 1 · Title (left) */}
        <motion.div className={`${s.text} ${s.left}`} style={{ opacity: o0, x: x0, y: "-50%" }}>
          <p className={s.kicker}>Nº 02 · MOBILE APP · iOS + ANDROID</p>
          <h2 className={s.title}>
            HeyYusuf.
            <br />
            <span className={s.serif}>Arabic, finally simple.</span>
          </h2>
          <p className={s.sub}>An Arabic learning app with a guide, Yusuf, who teaches like a friend.</p>
        </motion.div>

        {/* 2 · Three paths (right) */}
        <motion.div className={`${s.text} ${s.right}`} style={{ opacity: o1, x: x1, y: "-50%" }}>
          <p className={s.kicker}>THE PROBLEM IT SOLVES</p>
          <h2 className={s.title}>Arabic isn&apos;t <span className={s.serif}>one language.</span></h2>
          <p className={s.sub}>Most apps mix dialects. HeyYusuf keeps each learner on one clear path, and explains the little things as they go.</p>
          <div className={s.chips}>
            <span className={s.chip}>Modern Standard</span>
            <span className={s.chip}>Gulf</span>
            <span className={s.chip}>Egyptian</span>
          </div>
        </motion.div>

        {/* 3 · AI conversation partner (left) */}
        <motion.div className={`${s.text} ${s.left}`} style={{ opacity: o2, x: x2, y: "-50%" }}>
          <p className={s.kicker}>AI CONVERSATIONS</p>
          <h2 className={s.title}>A partner who <span className={s.serif}>talks back.</span></h2>
          <p className={s.sub}>Learners chat with Yusuf in real Arabic. He replies, keeps the conversation going, and offers a hint when they get stuck.</p>
        </motion.div>

        {/* 4 · Native audio (right) */}
        <motion.div className={`${s.text} ${s.right}`} style={{ opacity: o3, x: x3, y: "-50%" }}>
          <p className={s.kicker}>NATIVE AUDIO</p>
          <h2 className={s.title}>Hear it. <span className={s.serif}>Say it.</span></h2>
          <p className={s.sub}>Every line comes in Arabic script, transliteration and natural voice audio, one tap away.</p>
          <div className={s.chips}>
            <span className={s.chip}>React Native</span>
            <span className={s.chip}>Supabase</span>
            <span className={s.chip}>Claude API</span>
            <span className={s.chip}>ElevenLabs</span>
          </div>
        </motion.div>

        {/* 5 · Shipped (left) */}
        <motion.div className={`${s.text} ${s.left}`} style={{ opacity: o4, x: x4, y: "-50%" }}>
          <p className={s.kicker}>SHIPPED</p>
          <h2 className={s.title}>Live on <span className={s.serif}>both stores.</span></h2>
          <p className={s.sub}>Designed, built and launched end to end: product, curriculum, code and release.</p>
          <div className={s.stores}>
            <a className={s.store} href={APP_STORE} target="_blank" rel="noopener noreferrer">
              <Image src="/stack/app-store.svg" alt="" width={20} height={20} /> App Store
            </a>
            <a className={s.store} href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer">
              <Image src="/stack/google-play.svg" alt="" width={20} height={20} /> Google Play
            </a>
          </div>
        </motion.div>

        <div className={s.progress} aria-hidden>
          <motion.div className={s.progressBar} style={{ scaleX: p }} />
        </div>
      </div>
    </section>
  );
}
