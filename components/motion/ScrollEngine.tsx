"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * One scroll loop for the whole site. It only writes CSS variables; the look lives in CSS.
 *
 * [data-progress="pin"]   tall section with a sticky child: --p goes 0 → 1 while it is pinned
 * [data-progress="view"]  --p goes 0 → 1 from entering the bottom to leaving the top of the screen
 * [data-portal]           pinned sequence of [data-scene] layers. Each scene opens from a small
 *                         window to the full screen (--e), then the camera keeps moving into it
 *                         while the next one opens (--z). --v fades the waiting window in.
 * [data-reveal]           gets .is-in once when it scrolls into view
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
      root.style.setProperty("--page", clamp(scrollY / Math.max(1, root.scrollHeight - vh)).toFixed(4));
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const p = el.dataset.progress === "pin"
          ? clamp(-r.top / Math.max(1, r.height - vh))
          : clamp((vh - r.top) / (vh + r.height));
        el.style.setProperty("--p", p.toFixed(4));

        if (el.dataset.portal !== undefined) {
          const scenes = el.querySelectorAll<HTMLElement>("[data-scene]");
          const n = scenes.length;
          const T = p * (n - 1);
          // per transition: the next window first appears (30%), then opens to full screen (70%)
          const appear = (i: number) => (i <= 1 ? 1 : clamp((T - (i - 1)) / 0.3));
          const open = (i: number) => (i === 0 ? 1 : ease(clamp((T - (i - 1) - 0.3) / 0.7)));
          scenes.forEach((s, i) => {
            s.style.setProperty("--e", open(i).toFixed(4));
            s.style.setProperty("--v", appear(i).toFixed(4));
            s.style.setProperty("--z", (i < n - 1 ? open(i + 1) : 0).toFixed(4));
            s.style.setProperty("--nv", (i < n - 1 ? appear(i + 1) : 0).toFixed(4));
            s.toggleAttribute("data-current", Math.round(T) === i);
          });
        }
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    frame();

    // Elements that appear once. A low threshold, because clipped elements only count their visible part.
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.04, rootMargin: "0px 0px -10% 0px" }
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
