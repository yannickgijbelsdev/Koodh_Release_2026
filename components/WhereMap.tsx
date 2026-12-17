"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import { href, type Lang } from "@/lib/i18n";
import { map } from "@/lib/map";
import { cases } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Every site we make runs on our own servers.", nl: "Elke site die we maken draait op onze eigen servers." },
  p: { en: "They stand in Veghel, with a reserve in Helchteren. If something breaks, we fix it ourselves.", nl: "Ze staan in Veghel, met een reserve in Helchteren. Gaat er iets mis, dan lossen we het zelf op." },
  next: { en: "Next project", nl: "Volgend project" },
  servers: { en: "Our servers", nl: "Onze servers" },
  reserve: { en: "Reserve", nl: "Reserve" },
  work: { en: "Our work", nl: "Ons werk" },
};
const pos = (p: readonly number[]) => ({ left: `${(p[0] / map.w) * 100}%`, top: `${(p[1] / map.h) * 100}%` });
const place: Record<string, readonly number[]> = { grk: map.pins.genk, "sinterklaas-genk": map.pins.genk };

export default function WhereMap({ lang }: { lang: Lang }) {
  const [n, setN] = useState(0);
  const c = cases[n];
  return (
    <section className="where">
      <div className="wrap where-top">
        <h2>{tx.h[lang]}</h2>
        <p>{tx.p[lang]}</p>
      </div>
      <div className="wrap where-in">
        <ul className="where-list" aria-label={tx.work[lang]}>
          {cases.map((x, i) => <li key={x.slug}><button aria-pressed={i === n} onClick={() => setN(i)}>{x.name}</button></li>)}
        </ul>
        <div className="mapbox" aria-hidden="true">
          <svg viewBox={`0 0 ${map.w} ${map.h}`}>
            <path className="dots" d={map.dots.split(" ").map((d) => `M${d}h.01`).join("")} />
            {map.land.map((d, i) => <path key={i} className="land" d={d} />)}
          </svg>
          <span className="spot srv" style={pos(map.pins.veghel)}><i />Veghel<small>{tx.servers[lang]}</small></span>
          <span className="spot srv left" style={pos(map.pins.helchteren)}><i />Helchteren<small>{tx.reserve[lang]}</small></span>
          <span className={place[c.slug] ? "spot pic on" : "spot pic"} style={pos(map.pins.genk)}><Image src="/img/work/grk-studio.jpg" alt="" width={120} height={120} />Genk</span>
        </div>
        <article className="pcard" key={c.slug}>
          <div className="pcard-txt">
            <p className="tag">{c.made[lang]}</p>
            <h3>{c.name}</h3>
            <p>{c.text[lang]}</p>
            <p className="pcard-links"><Link href={href(lang, `/nieuws/${c.article}`)}>{ui.readStory[lang]}</Link><button className="btn" onClick={() => setN((n + 1) % cases.length)}>{tx.next[lang]}</button></p>
          </div>
          <div className="pcard-img"><Image src={c.image} alt={c.alt[lang]} fill sizes="(max-width: 900px) 100vw, 380px" /><Link className="pcard-open" href={href(lang, "/work") + `#${c.slug}`} aria-label={c.name}><Icon name="expand" /></Link></div>
        </article>
      </div>
    </section>
  );
}
