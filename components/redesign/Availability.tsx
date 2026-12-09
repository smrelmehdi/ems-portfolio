import { AVAILABILITY } from "./availability";
import s from "./Availability.module.css";

/** "Available for new projects" with the booked bar. Used in the hero and the footer. */
export default function Availability({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const load = Math.min(100, Math.max(0, AVAILABILITY.load));
  const busy = load >= 70;
  const color = busy ? "#F59E0B" : "#16A34A";
  const label = busy ? "Limited availability" : "Available for new projects";
  return (
    <div className={`${s.capacity} ${s[tone]} ${className}`} role="status" aria-label={`${label}, schedule ${load}% booked`}>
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
