"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide scroll motion:
 * - [data-reveal="up|blur|scale|left|right|clip|tilt"] elements animate in when they enter the screen,
 *   children of [data-stagger] follow one after another
 * - [data-count] numbers count up from zero
 * - buttons lean towards the pointer (magnetic)
 */
export default function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("js-motion");

    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((g) => {
      Array.from(g.children).forEach((c, i) => {
        const el = c as HTMLElement;
        if (!el.dataset.reveal) el.dataset.reveal = g.dataset.stagger || "up";
        el.style.setProperty("--d", `${i * 90}ms`);
      });
    });

    const count = (el: HTMLElement) => {
      const end = parseFloat(el.dataset.count || "0");
      const suffix = el.dataset.suffix || "";
      if (still) { el.textContent = `${end}${suffix}`; return; }
      const t0 = performance.now(), dur = 1400;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        el.textContent = `${Math.round(end * e)}${suffix}`;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          if (el.dataset.count) count(el);
          io.unobserve(el);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]").forEach((el) => {
      if (still) el.classList.add("is-in");
      else io.observe(el);
    });

    // Magnetic buttons
    const cleanups: (() => void)[] = [];
    if (matchMedia("(hover:hover)").matches && !still) {
      document.querySelectorAll<HTMLElement>(".btn,.sc .visit").forEach((b) => {
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.setProperty("--mx", `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
          b.style.setProperty("--my", `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
        };
        const leave = () => { b.style.setProperty("--mx", "0px"); b.style.setProperty("--my", "0px"); };
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", leave);
        cleanups.push(() => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", leave); });
      });
    }
    // Stacked banners: the current one sinks back while the next slides over it,
    // and each banner's illustration assembles when the banner arrives.
    const stacks = Array.from(document.querySelectorAll<HTMLElement>(".svstack, .stack"));
    const ioOn = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-on")),
      { threshold: 0.35 }
    );
    document.querySelectorAll(".sv").forEach((el) => (still ? el.classList.add("is-on") : ioOn.observe(el)));
    let ticking = false;
    const sink = () => {
      ticking = false;
      stacks.forEach((st) => {
        const cards = Array.from(st.children) as HTMLElement[];
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const a = card.getBoundingClientRect(), b = next.getBoundingClientRect();
          const p = Math.max(0, Math.min(1, 1 - (b.top - a.top) / Math.max(1, a.height)));
          card.style.setProperty("--sink", p.toFixed(3));
        });
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(sink); } };
    if (!still && stacks.length) { addEventListener("scroll", onScroll, { passive: true }); sink(); }

    return () => {
      io.disconnect();
      ioOn.disconnect();
      removeEventListener("scroll", onScroll);
      cleanups.forEach((c) => c());
    };
  }, [pathname]);

  return null;
}
