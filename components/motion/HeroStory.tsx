"use client";

import { useEffect, useRef } from "react";

/**
 * Sticky hero that plays a story while you scroll: the headline drifts away,
 * the sentence lights up word by word and the tunnel speeds up.
 */
export default function HeroStory({ words, children }: { words: number; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = track.current;
    const hero = t?.querySelector<HTMLElement>(".hero");
    if (!t || !hero) return;
    let ticking = false;
    const upd = () => {
      const r = t.getBoundingClientRect();
      const span = t.offsetHeight - hero.offsetHeight;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, span)));
      const pa = Math.min(1, p / 0.32), pb = Math.max(0, Math.min(1, (p - 0.3) / 0.14));
      hero.style.setProperty("--pa", pa.toFixed(3));
      hero.style.setProperty("--oa", (1 - pa).toFixed(3));
      hero.style.setProperty("--ob", pb.toFixed(3));
      hero.style.setProperty("--w", (Math.max(0, (p - 0.36) / 0.5) * (words + 1)).toFixed(2));
      window.dispatchEvent(new CustomEvent("koodh:tunnel-boost", { detail: { id: "hero", value: p * 520 } }));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(upd); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    upd();
    return () => removeEventListener("scroll", onScroll);
  }, [words]);
  return (
    <div className="hero-track" id="top" ref={track}>
      {children}
    </div>
  );
}
