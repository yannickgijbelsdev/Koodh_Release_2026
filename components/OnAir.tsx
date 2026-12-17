"use client";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

const items = [
  { at: "16:00", w: 3, en: "News and weather", nl: "Nieuws en weer" },
  { at: "16:04", w: 4, en: "Opening record", nl: "Openingsplaat" },
  { at: "16:08", w: 3, en: "Welcome", nl: "Welkom" },
  { at: "16:11", w: 9, en: "Interview", nl: "Interview" },
  { at: "16:20", w: 3, en: "Ad break", nl: "Reclameblok" },
];
const tx = { h: { en: "On air", nl: "Op antenne" }, ex: { en: "Example", nl: "Voorbeeld" } };

/** A small white card, like a phone widget: the hour runs as bars, the current item lights up. */
export default function OnAir({ lang }: { lang: Lang }) {
  const [i, setI] = useState(1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="onair" role="img" aria-label={`${tx.h[lang]}: ${items[i][lang]} (${tx.ex[lang]})`}>
      <p className="onair-h"><span>{tx.h[lang]}</span><b>{items[i].at}</b></p>
      <div className="onair-bars" aria-hidden="true">
        {items.map((x, n) => <span key={x.at} style={{ flexGrow: x.w }} className={n === i ? "on" : n < i ? "past" : undefined}><i /><i /></span>)}
      </div>
      <p key={i} className="onair-now" aria-hidden="true">{items[i][lang]}</p>
    </div>
  );
}
