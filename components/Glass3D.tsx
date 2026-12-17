"use client";
import { useEffect, useRef } from "react";

/**
 * A real 3D object, drawn with three.js.
 * "chevron": the < from the Koodh logo in glossy blue, with small spheres around it.
 * "servers": three server blocks with lights, turning as you scroll.
 * It follows the pointer, turns with the scroll, pauses off screen and stands still for reduced motion.
 */
export default function Glass3D({ variant = "chevron", className }: { variant?: "chevron" | "servers"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    let stop = () => {};
    let cancelled = false;
    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (cancelled) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); } catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 11);
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 6); scene.add(key);
      const rim = new THREE.DirectionalLight(0x8fa8ff, 3); rim.position.set(-6, -2, -4); scene.add(rim);

      const blue = new THREE.MeshPhysicalMaterial({ color: 0x3e5bb8, roughness: 0.12, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 0.35, iridescenceIOR: 1.4, sheen: 0.4, sheenColor: new THREE.Color(0xc3d1fb) });
      const pearl = new THREE.MeshPhysicalMaterial({ color: 0xf2f5ff, roughness: 0.18, clearcoat: 1, iridescence: 0.6 });
      const sky = new THREE.MeshPhysicalMaterial({ color: 0xc3d1fb, roughness: 0.2, clearcoat: 1 });
      const group = new THREE.Group(); scene.add(group);
      const floaters: { m: InstanceType<typeof THREE.Mesh>; base: InstanceType<typeof THREE.Vector3>; s: number }[] = [];

      if (variant === "chevron") {
        // the two strokes of the < in the Koodh wordmark
        const stroke = (rot: number) => {
          const g = new RoundedBoxGeometry(3.4, 0.82, 0.82, 6, 0.4);
          const m = new THREE.Mesh(g, blue);
          m.rotation.z = rot;
          m.position.set(Math.cos(rot) * 1.62 - 0.9, Math.sin(rot) * 1.62, 0);
          return m;
        };
        group.add(stroke(Math.PI * 0.22), stroke(-Math.PI * 0.22));
        const ball = (r: number, mat: InstanceType<typeof THREE.MeshPhysicalMaterial>, x: number, y: number, z: number) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat);
          m.position.set(x, y, z); scene.add(m); floaters.push({ m, base: m.position.clone(), s: Math.random() * 6 });
        };
        ball(0.55, pearl, 2.1, 1.7, 0.6); ball(0.32, sky, 2.6, -1.6, 1.2); ball(0.22, blue, -2.9, -2.1, 0.4); ball(0.4, sky, -2.5, 2.2, -1);
        group.rotation.set(0.2, -0.5, 0);
      } else {
        const led = new THREE.MeshBasicMaterial({ color: 0x9fe8b6 });
        const led2 = new THREE.MeshBasicMaterial({ color: 0x8fa8ff });
        for (let i = 0; i < 3; i++) {
          const unit = new THREE.Group();
          unit.add(new THREE.Mesh(new RoundedBoxGeometry(4, 0.9, 2.6, 6, 0.22), i === 1 ? pearl : blue));
          for (let j = 0; j < 4; j++) {
            const l = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.02), j < 2 ? led : led2);
            l.position.set(-1.4 + j * 0.45, 0.05, 1.31); unit.add(l);
          }
          const vent = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.34, 0.05, 2, 0.04), sky);
          vent.position.set(1.1, 0, 1.31); unit.add(vent);
          unit.position.y = (i - 1) * 1.15;
          unit.userData.i = i;
          group.add(unit);
        }
        group.rotation.set(0.42, -0.62, 0);
      }

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let w = 0, h = 0, raf = 0, on = true, t0 = performance.now();
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      let scrollP = 0;
      const size = () => {
        w = host.clientWidth; h = host.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
        renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%";
      };
      const frame = (now: number) => {
        raf = 0;
        const t = (now - t0) / 1000;
        pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05;
        const r = host.getBoundingClientRect();
        scrollP = Math.min(1, Math.max(-1, (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight));
        if (variant === "chevron") {
          group.rotation.y = -0.5 + pointer.x * 0.45 + Math.sin(t * 0.5) * 0.12 + scrollP * 0.9;
          group.rotation.x = 0.2 + pointer.y * 0.3 + Math.cos(t * 0.4) * 0.06;
          group.position.y = Math.sin(t * 0.8) * 0.12;
          floaters.forEach((f, i) => f.m.position.set(f.base.x + Math.sin(t * 0.6 + f.s) * 0.18, f.base.y + Math.cos(t * 0.7 + f.s) * 0.22, f.base.z + pointer.x * (i % 2 ? .5 : -.5)));
        } else {
          group.rotation.y = -0.62 + pointer.x * 0.3 + scrollP * 0.8;
          group.rotation.x = 0.42 + pointer.y * 0.15;
          group.children.forEach((u) => { u.position.x = Math.sin(t * 0.9 + u.userData.i) * 0.08 + (u.userData.i - 1) * scrollP * 0.6; });
        }
        renderer.render(scene, camera);
        if (on && !still && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
      const move = (e: PointerEvent) => { pointer.tx = (e.clientX / innerWidth) * 2 - 1; pointer.ty = (e.clientY / innerHeight) * 2 - 1; };
      const ro = new ResizeObserver(() => { size(); go(); });
      const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) go(); });
      ro.observe(host); io.observe(host);
      addEventListener("pointermove", move, { passive: true });
      document.addEventListener("visibilitychange", go);
      size(); go();
      host.classList.add("ready");
      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", go);
        scene.traverse((o) => { const m = o as InstanceType<typeof THREE.Mesh>; m.geometry?.dispose?.(); });
        [blue, pearl, sky].forEach((m) => m.dispose()); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })();
    return () => { cancelled = true; stop(); };
  }, [variant]);
  return <div ref={ref} className={`g3d ${className ?? ""}`} aria-hidden="true" />;
}
