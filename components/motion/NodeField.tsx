"use client";

import { useEffect, useRef } from "react";

// The koodh beak (the "<" of the logo), drawn a little bolder so it reads as a shape of dots
const BEAK: [number, number][] = [
  [92, 0], [140, 0], [58, 100], [140, 200], [92, 200], [10, 100],
];
const LABELS = ["website", "mailbox", "Teams", "Wi-Fi", "laptop", "printer", "DNS", "SharePoint", "licences", "router"];

function inPoly(x: number, y: number, poly: [number, number][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * A loose network of everything a business runs on (mailboxes, Wi-Fi, laptops, ...).
 * While the hero is pinned and you scroll, the scattered nodes pull together into the koodh beak.
 */
export default function NodeField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const host = cv.closest<HTMLElement>("[data-progress]");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true;
    let mx = -9999, my = -9999;
    type N = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; tx: number; ty: number; r: number; label?: string; hub: boolean };
    let nodes: N[] = [];

    const build = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = W < 700 ? 54 : 96;
      // target points inside the beak, scaled to the right side of the hero
      const bx0 = 10, by0 = 0, bw = 130, bh = 200;
      const size = Math.min(H * 0.62, W * (W < 700 ? 0.7 : 0.34));
      const ox = W < 700 ? W * 0.5 - (size * bw) / bh / 2 : W * 0.7 - (size * bw) / bh / 2;
      const oy = W < 700 ? H * 0.62 - size / 2 : H * 0.5 - size / 2;
      let seed = 3;
      const R = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
      const targets: [number, number][] = [];
      // edge points first so the outline reads clearly, then fill
      for (let i = 0; i < BEAK.length; i++) {
        const [ax, ay] = BEAK[i], [bx, by] = BEAK[(i + 1) % BEAK.length];
        for (let t = 0; t < 1; t += 0.25) targets.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
      }
      while (targets.length < count) {
        const x = bx0 + R() * bw, y = by0 + R() * bh;
        if (inPoly(x, y, BEAK)) targets.push([x, y]);
      }
      nodes = targets.slice(0, count).map(([x, y], i) => {
        const hx = R() * W, hy = R() * H;
        return {
          x: hx, y: hy, vx: (R() - 0.5) * 0.25, vy: (R() - 0.5) * 0.25, hx, hy,
          tx: ox + ((x - bx0) / bh) * size, ty: oy + ((y - by0) / bh) * size,
          r: i % 9 === 0 ? 3.6 : 1.8 + R() * 1.4,
          label: i % 9 === 0 ? LABELS[(i / 9) % LABELS.length] : undefined,
          hub: i % 9 === 0,
        };
      });
    };

    const progress = () => {
      if (!host) return 0;
      const r = host.getBoundingClientRect();
      const p = -r.top / Math.max(1, r.height - innerHeight);
      return p < 0 ? 0 : p > 1 ? 1 : p;
    };
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const draw = () => {
      const p = ease(Math.min(1, progress() / 0.7));
      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        if (!still) {
          n.hx += n.vx; n.hy += n.vy;
          if (n.hx < 0 || n.hx > W) n.vx *= -1;
          if (n.hy < 0 || n.hy > H) n.vy *= -1;
        }
        let x = n.hx + (n.tx - n.hx) * p, y = n.hy + (n.ty - n.hy) * p;
        const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
        if (d < 120 && p < 0.95) { const f = (1 - d / 120) * 26 * (1 - p); x += (dx / (d || 1)) * f; y += (dy / (d || 1)) * f; }
        n.x += (x - n.x) * 0.18; n.y += (y - n.y) * 0.18;
      }
      const maxD = 110 - p * 60;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxD) {
            ctx.strokeStyle = `rgba(62,91,184,${(1 - d / maxD) * (0.35 + p * 0.3)})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.font = "500 11px 'JetBrains Mono Variable', ui-monospace, monospace";
      for (const n of nodes) {
        ctx.fillStyle = n.hub ? "#3E5BB8" : "rgba(10,15,46,.55)";
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + (n.hub ? p * 1.5 : 0), 0, Math.PI * 2); ctx.fill();
        if (n.label && p < 0.6) {
          ctx.fillStyle = `rgba(10,15,46,${0.6 * (1 - p / 0.6)})`;
          ctx.fillText(n.label, n.x + 9, n.y + 4);
        }
      }
      if (visible) raf = requestAnimationFrame(draw);
    };

    build();
    const onResize = () => build();
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = -9999; my = -9999; };
    addEventListener("resize", onResize);
    cv.parentElement?.addEventListener("pointermove", onMove);
    cv.parentElement?.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([e]) => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener("resize", onResize);
      cv.parentElement?.removeEventListener("pointermove", onMove);
      cv.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="nodefield" aria-hidden="true" />;
}
