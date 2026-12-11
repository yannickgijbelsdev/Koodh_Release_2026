"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * One scroll loop for the whole site. It writes CSS variables; the animations themselves live in CSS.
 *
 * [data-progress="pin"]   tall section with a sticky child: --p goes 0 → 1 while it is pinned
 * [data-progress="view"]  --p goes 0 → 1 from entering the bottom to leaving the top of the screen
 * [data-progress="enter"] --p goes 0 → 1 while the element travels the lower 80% of the screen
 * [data-steps="n"]        children [data-step] get their own --lp (0 → 1) and the element gets data-active
 * [data-reveal]           gets .is-in once when it scrolls into view
 * html                    --page: progress of the whole page (for the progress bar)
 */
export default function ScrollEngine() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) root.classList.add("still");

    const tracked = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
    let ticking = false;

    const frame = () => {
      ticking = false;
      const vh = innerHeight;
      const docH = document.documentElement.scrollHeight - vh;
      root.style.setProperty("--page", clamp(scrollY / Math.max(1, docH)).toFixed(4));
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const mode = el.dataset.progress;
        let p = 0;
        if (mode === "pin") p = clamp(-r.top / Math.max(1, r.height - vh));
        else if (mode === "enter") p = clamp((vh - r.top) / (vh * 0.8));
        else p = clamp((vh - r.top) / (vh + r.height));
        el.style.setProperty("--p", p.toFixed(4));
        const n = Number(el.dataset.steps || 0);
        const flat = el.dataset.flat && matchMedia(`(max-width: ${el.dataset.flat}px)`).matches;
        if (n && !flat) {
          const steps = el.querySelectorAll<HTMLElement>("[data-step]");
          const centered = el.dataset.align === "center";
          // centered: step i is complete when the track has moved it to the middle (p = i / (n - 1))
          steps.forEach((s, i) => s.style.setProperty("--lp", (centered ? clamp(p * (n - 1) - i + 1) : clamp(p * n - i)).toFixed(4)));
          const active = String(centered ? Math.round(p * (n - 1)) : Math.min(n - 1, Math.floor(p * n * 0.999)));
          if (el.dataset.active !== active) el.dataset.active = active;
        }
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    frame();

    // One-off reveals
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((g) => {
      Array.from(g.children).forEach((c, i) => {
        const el = c as HTMLElement;
        if (!el.dataset.reveal) el.dataset.reveal = g.dataset.stagger || "rise";
        el.style.setProperty("--d", `${i * 80}ms`);
      });
    });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      // low threshold: clipped elements (mask reveal) only count their visible part
      { threshold: 0.04, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => (still ? el.classList.add("is-in") : io.observe(el)));

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
