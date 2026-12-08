import Image from "next/image";
import s from "./AboutIntro.module.css";

export default function AboutIntro() {
  return (
    <section id="about" className={s.section}>
      <div className={s.wrap}>
        <p className={`${s.line} ${s.hi} ${s.reveal}`}>
          Hi, I&apos;m
          <span className={s.photo}>
            <Image src="/mehdi.jpg" alt="Mehdi" fill sizes="160px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
          </span>
          <span className={s.name}>
            Mehdi<span className={s.dot}>.</span>
          </span>
        </p>
        <p className={`${s.line} ${s.grey} ${s.reveal}`}>I design it. I build it.</p>
        <p className={`${s.line} ${s.reveal}`}>Then I make sure it sells.</p>
        <div className={`${s.facts} ${s.reveal}`}>
          <span className={s.fact}>Developer + marketer</span>
          <span className={s.fact}>Based in Dubai</span>
          <span className={s.fact}>Websites, apps, ads and AI</span>
        </div>
      </div>
    </section>
  );
}
