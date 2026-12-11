/* 3D tunnel of floating koodh panels. Ported 1:1 from the previous koodh.com. */
/* eslint-disable */
const BEAK = '<svg viewBox="66 26 42 51" width="9"><polygon fill="#fff" points="91.95,30.476 98.589,30.476 77.733,47.939 102.696,72.502 96.441,72.502 71.467,47.939"/></svg>';
const T = [
  () => `<div class="t"><i></i>deploy.ts</div><code><b>await</b> koodh.<em>deploy</em>({
  env: <em>"production"</em>
});
<b>const</b> site = build(brand);</code>`,
  () => `<div class="t"><i></i>Traffic</div><div class="bars">${[30, 52, 40, 70, 58, 84, 66, 92].map((h) => `<span style="height:${h}%"></span>`).join("")}</div>`,
  () => `<div class="t"><i></i>Microsoft 365</div><div class="row"><span class="av"></span><div style="flex:1"><div class="ln" style="width:80%"></div><div class="ln" style="width:55%"></div></div></div><div class="ln" style="width:90%;margin-top:10px"></div>`,
  () => `<div class="t"><i></i>Wi-Fi · Office</div><div class="row"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0"/></svg><div style="flex:1"><div class="ln" style="width:70%"></div><div class="ln" style="width:40%"></div></div></div>`,
  () => `<div class="row" style="margin-bottom:8px">${BEAK}<b style="font-size:12px;letter-spacing:.02em">koodh</b></div><div class="ln" style="width:70%"></div><div class="ln" style="width:45%"></div>`,
  () => `<div class="ln" style="width:85%"></div><div class="ln" style="width:65%"></div><div class="ln" style="width:75%"></div><div class="ln" style="width:40%"></div>`,
  () => `<div class="t"><i></i>network.cfg</div><code>ssid <em>"Office"</em> band 5GHz
vlan 10 name <em>"Staff"</em>
<b>@</b> 6/6 access points up</code>`,
];

export default function mountTunnel(el, o) {
  o = Object.assign({ n: 30, depth: 2600, speed: 120 }, o || {});
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = document.createElement("div");
  scene.className = "tn-scene";
  el.appendChild(scene);
  let seed = o.seed || 7;
  const R = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  let W = el.clientWidth, H = el.clientHeight;
  const ps = [];
  function place(p, z) {
    const a = R() * Math.PI * 2, r = 0.55 + R() * 0.6;
    p.x = Math.cos(a) * r * Math.max(W, 600) * 0.62;
    p.y = Math.sin(a) * r * Math.max(H, 500) * 0.62;
    p.ry = -Math.cos(a) * 28;
    p.rx = Math.sin(a) * 18;
    p.z = z;
  }
  for (let i = 0; i < o.n; i++) {
    const d = document.createElement("div"), k = i % T.length, w = 150 + Math.round(R() * 170);
    d.className = "tn-p" + (R() < 0.18 ? " solid" : "");
    d.style.width = w + "px";
    d.innerHTML = T[k](w);
    scene.appendChild(d);
    const p = { el: d };
    place(p, -o.depth * (i / o.n));
    ps.push(p);
  }
  let boost = 0, mx = 0, my = 0, cx = 0, cy = 0, last = performance.now(), vis = true, raf = 0, dead = false;
  const host = el.parentElement;
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;
    my = (e.clientY - r.top) / r.height - 0.5;
  };
  host.addEventListener("pointermove", onMove, { passive: true });
  function frame(now) {
    if (dead) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    cx += (mx - cx) * 0.05;
    cy += (my - cy) * 0.05;
    el.style.perspectiveOrigin = 50 + cx * 18 + "% " + (50 + cy * 18) + "%";
    const v = (o.speed + boost) * (still ? 0 : 1);
    for (const p of ps) {
      p.z += v * dt;
      if (p.z > 260) place(p, p.z - o.depth - 260);
      const f = Math.pow(Math.min(1, Math.max(0, (p.z + o.depth) / (o.depth * 0.7))), 2.2) * Math.max(0, Math.min(1, (260 - p.z) / 320));
      p.el.style.opacity = f.toFixed(3);
      p.el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,${p.z.toFixed(1)}px) translate(-50%,-50%) rotateY(${p.ry.toFixed(1)}deg) rotateX(${p.rx.toFixed(1)}deg)`;
    }
    if (vis) raf = requestAnimationFrame(frame);
  }
  const io = new IntersectionObserver((es) => {
    const v = es[0].isIntersecting;
    if (v && !vis) { vis = true; last = performance.now(); raf = requestAnimationFrame(frame); } else vis = v;
  });
  io.observe(el);
  const onResize = () => { W = el.clientWidth; H = el.clientHeight; };
  addEventListener("resize", onResize);
  raf = requestAnimationFrame(frame);
  return {
    set boost(b) { boost = b; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", onResize);
      host.removeEventListener("pointermove", onMove);
      scene.remove();
    },
  };
}
