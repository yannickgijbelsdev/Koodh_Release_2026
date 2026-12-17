"use client";
import { useEffect, useRef } from "react";

/** A radio signal behind the headline. It swells near the pointer and when someone types (event "signal"). */
export default function Signal() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, on = true, px = 0.7, tx = 0.7, boost = 0, t0 = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
      if (still) draw(1400);
    };
    const draw = (t: number) => {
      g.clearRect(0, 0, w, h);
      px += (tx - px) * 0.05; boost *= 0.95;
      const lines = w < 700 ? 9 : 15, step = w < 700 ? 8 : 10;
      for (let l = 0; l < lines; l++) {
        const k = l / (lines - 1), s = t / 1000;
        g.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const u = x / w, near = Math.exp(-((u - px) ** 2) * 16);
          const amp = h * (0.05 + near * 0.2 + boost * near * 0.22) * (0.35 + k * 0.65);
          const y = h * 0.6 + (k - 0.5) * h * 0.2 + Math.sin(u * 9 + s * 0.8 + k * 2.6) * amp * 0.7 + Math.sin(u * 23 - s * 1.5 + k * 4) * amp * 0.34;
          if (x) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.strokeStyle = `rgba(${Math.round(80 + k * 115)},${Math.round(110 + k * 99)},${Math.round(215 + k * 36)},${0.12 + k * 0.42})`;
        g.lineWidth = 1.4;
        g.stroke();
      }
    };
    const loop = (t: number) => { raf = 0; if (t - t0 > 15) { draw(t); t0 = t; } if (on && !document.hidden) raf = requestAnimationFrame(loop); };
    const start = () => { if (!still && on && !raf) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { tx = e.clientX / innerWidth; };
    const pulse = () => { boost = Math.min(1.4, boost + 0.55); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; start(); });
    const ro = new ResizeObserver(size);
    ro.observe(c); io.observe(c);
    addEventListener("pointermove", move, { passive: true }); addEventListener("signal", pulse); document.addEventListener("visibilitychange", start);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener("pointermove", move); removeEventListener("signal", pulse); document.removeEventListener("visibilitychange", start); };
  }, []);
  return <canvas ref={ref} className="signal" aria-hidden="true" />;
}
