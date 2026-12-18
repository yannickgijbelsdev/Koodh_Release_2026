"use client";
import { useEffect, useRef } from "react";

/**
 * Two server racks in 3D, drawn with three.js: the main one in the Netherlands and the reserve in Belgium.
 * A light travels along the cable between them, for the copy that goes from one to the other.
 * It turns a little with the pointer and the scroll, pauses off screen and stands still for reduced motion.
 */
export default function Racks3D() {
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
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.75;
      const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
      const sun = new THREE.DirectionalLight(0xffffff, 2.4);
      sun.position.set(-5, 9, 6); sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 8; sun.shadow.bias = -0.0005;
      Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
      scene.add(sun);
      scene.add(new THREE.HemisphereLight(0xdfe7ff, 0x8a93a8, 0.6));

      const mats: InstanceType<typeof THREE.Material>[] = [];
      const m = <T extends InstanceType<typeof THREE.Material>>(x: T) => (mats.push(x), x);
      const frame = m(new THREE.MeshPhysicalMaterial({ color: 0x1c2234, metalness: 0.7, roughness: 0.38, clearcoat: 0.4 }));
      const chassis = m(new THREE.MeshPhysicalMaterial({ color: 0x2b3349, metalness: 0.55, roughness: 0.42 }));
      const bay = m(new THREE.MeshStandardMaterial({ color: 0xc9d1e3, metalness: 0.6, roughness: 0.35 }));
      const accent = m(new THREE.MeshStandardMaterial({ color: 0x3e5bb8, emissive: 0x3e5bb8, emissiveIntensity: 0.55, roughness: 0.3 }));
      const green = m(new THREE.MeshBasicMaterial({ color: 0x5fe39a }));
      const blue = m(new THREE.MeshBasicMaterial({ color: 0x8fa8ff }));
      const off = m(new THREE.MeshBasicMaterial({ color: 0x3a435c }));
      const cableMat = m(new THREE.MeshStandardMaterial({ color: 0x9aa7c7, roughness: 0.5, metalness: 0.2, transparent: true, opacity: 0.55 }));
      const pulseMat = m(new THREE.MeshBasicMaterial({ color: 0x8fa8ff }));

      const leds: { mesh: InstanceType<typeof THREE.Mesh>; phase: number; rate: number }[] = [];
      const add = (parent: InstanceType<typeof THREE.Object3D>, geo: unknown, mat: InstanceType<typeof THREE.Material>, x: number, y: number, z: number, shadow = true) => {
        const mesh = new THREE.Mesh(geo as never, mat); mesh.position.set(x, y, z); mesh.castShadow = shadow; mesh.receiveShadow = shadow; parent.add(mesh); return mesh;
      };

      const W = 2.2, D = 2.4, U = 0.36;
      const bayGeo = new RoundedBoxGeometry(0.13, U * 0.62, 0.05, 2, 0.015);
      const ledGeo = new THREE.SphereGeometry(0.028, 12, 8);
      const rack = (units: number, x: number) => {
        const g = new THREE.Group(); g.position.x = x; scene.add(g);
        const H = units * U + 0.5;
        // four posts, a roof and a plinth
        for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, new RoundedBoxGeometry(0.12, H, 0.12, 2, 0.03), frame, px * (W / 2 + 0.02), H / 2, pz * (D / 2));
        add(g, new RoundedBoxGeometry(W + 0.28, 0.12, D + 0.16, 3, 0.04), frame, 0, H + 0.04, 0);
        add(g, new RoundedBoxGeometry(W + 0.28, 0.16, D + 0.16, 3, 0.05), frame, 0, 0.06, 0);
        for (let i = 0; i < units; i++) {
          const y = 0.3 + i * U + U / 2;
          const big = i === 0 || i === units - 1;
          add(g, new RoundedBoxGeometry(W - 0.06, U - 0.04, D - 0.2, 2, 0.02), chassis, 0, y, 0);
          add(g, new THREE.BoxGeometry(0.05, U * 0.5, 0.02), accent, -W / 2 + 0.14, y, D / 2 - 0.09, false);
          const bays = big ? 8 : 10;
          for (let b = 0; b < bays; b++) add(g, bayGeo, bay, -W / 2 + 0.34 + b * 0.155, y, D / 2 - 0.1, false);
          for (let l = 0; l < 3; l++) {
            const led = add(g, ledGeo, l === 2 ? blue : green, W / 2 - 0.34 + l * 0.1, y, D / 2 - 0.085, false);
            leds.push({ mesh: led, phase: Math.random() * 10, rate: 1 + Math.random() * 3 });
          }
        }
        return { g, H };
      };
      const main = rack(7, -1.55);
      const reserve = rack(4, 1.75);

      // cable between the two, with a light travelling to the reserve
      const a = new THREE.Vector3(-1.55, main.H + 0.12, 0), b = new THREE.Vector3(1.75, reserve.H + 0.12, 0);
      const curve = new THREE.QuadraticBezierCurve3(a, new THREE.Vector3(0.1, main.H + 1.4, 0), b);
      add(scene, new THREE.TubeGeometry(curve, 64, 0.025, 8), cableMat, 0, 0, 0, false);
      const pulse = add(scene, new THREE.SphereGeometry(0.075, 16, 12), pulseMat, 0, 0, 0, false);

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), m(new THREE.ShadowMaterial({ opacity: 0.18 })));
      floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

      const look = new THREE.Vector3(0.1, 1.35, 0);
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let raf = 0, on = true;
      const t0 = performance.now();
      const p = { x: 0, tx: 0 };
      const size = () => {
        const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
        renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%";
      };
      const draw = (now: number) => {
        raf = 0;
        const t = (now - t0) / 1000;
        p.x += (p.tx - p.x) * 0.05;
        const r = host.getBoundingClientRect();
        const s = Math.min(1, Math.max(-1, (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight));
        const angle = -0.55 + p.x * 0.14 + s * 0.22;
        const dist = camera.aspect < 1 ? 16.5 : 14;
        camera.position.set(Math.sin(angle) * dist, 4.6, Math.cos(angle) * dist);
        camera.lookAt(look);
        leds.forEach((l) => { l.mesh.visible = still || Math.sin(t * l.rate + l.phase) > -0.6; });
        const k = still ? 0.55 : (t * 0.35) % 1;
        pulse.position.copy(curve.getPoint(k));
        pulse.scale.setScalar(0.6 + Math.sin(k * Math.PI) * 0.6);
        renderer.render(scene, camera);
        if (on && !still && !document.hidden) raf = requestAnimationFrame(draw);
      };
      const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
      const move = (e: PointerEvent) => { p.tx = (e.clientX / innerWidth) * 2 - 1; };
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
        scene.traverse((o) => (o as InstanceType<typeof THREE.Mesh>).geometry?.dispose?.());
        mats.forEach((x) => x.dispose()); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })();
    return () => { cancelled = true; stop(); };
  }, []);
  return <div ref={ref} className="g3d" aria-hidden="true" />;
}
