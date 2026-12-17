"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

/** Big choices. With a mouse, a photo of that situation follows the pointer. */
export default function Situations({ rows }: { rows: { href: string; h: string; p: string; img: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(-1);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div className="situ-list" ref={ref} onPointerMove={move} onPointerLeave={() => setOn(-1)}>
      <ul>{rows.map((s, n) => <li key={s.href} data-in><Link href={s.href} onPointerEnter={(e) => { move(e); setOn(n); }}><h3><span>{s.h}</span></h3><p>{s.p}</p></Link></li>)}</ul>
      <div className={on >= 0 ? "peek on" : "peek"} aria-hidden="true">{rows.map((s, n) => <Image key={s.href} src={s.img} alt="" fill sizes="340px" className={n === on ? "on" : undefined} />)}</div>
    </div>
  );
}
