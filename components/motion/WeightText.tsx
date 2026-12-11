"use client";

import { useEffect, useRef } from "react";

/** Letters swell to a heavier weight around the pointer (Outfit is a variable font). */
export default function WeightText({ text, href, className }: { text: string; href: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover:hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-ch]"));
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        for (const c of chars) {
          const r = c.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          const w = 200 + 700 * Math.max(0, 1 - d / 260);
          c.style.fontVariationSettings = `"wght" ${w.toFixed(0)}`;
        }
      });
    };
    const leave = () => chars.forEach((c) => (c.style.fontVariationSettings = ""));
    const zone = el.parentElement!;
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", leave);
    return () => { zone.removeEventListener("pointermove", move); zone.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <a ref={ref} href={href} className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => <span key={i} data-ch aria-hidden="true">{ch}</span>)}
    </a>
  );
}
