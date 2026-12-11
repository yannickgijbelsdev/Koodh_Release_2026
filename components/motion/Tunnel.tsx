"use client";

import { useEffect, useRef } from "react";
import mountTunnel from "./tunnel";

type Props = { n?: number; seed?: number; speed?: number; id?: string };

/** Floating 3D panels. Scroll speed can be boosted through the `koodh:tunnel-boost` event. */
export default function Tunnel({ n = 30, seed = 7, speed = 120, id }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const t = mountTunnel(ref.current, { n, seed, speed });
    const onBoost = (e: Event) => {
      if (id && (e as CustomEvent).detail?.id === id) t.boost = (e as CustomEvent).detail.value;
    };
    window.addEventListener("koodh:tunnel-boost", onBoost);
    return () => {
      window.removeEventListener("koodh:tunnel-boost", onBoost);
      t.destroy();
    };
  }, [n, seed, speed, id]);
  return <div className="tunnel" ref={ref} aria-hidden="true" />;
}
