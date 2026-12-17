"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "One hour on air with Clara", nl: "Een uur op antenne met Clara" },
  steps: [
    { at: "16:00", h: { en: "The news goes online", nl: "Het nieuws gaat online" }, p: { en: "Write it, add a photo and it’s on your site before the bulletin ends.", nl: "Schrijf het, voeg een foto toe en het staat op je site voordat het bulletin voorbij is." } },
    { at: "16:11", h: { en: "The rundown moves along", nl: "Het draaiboek schuift mee" }, p: { en: "The guest is late, so you drag the request forward. Everyone sees the new order.", nl: "De gast is te laat, dus je sleept de verzoekplaat naar voren. Iedereen ziet de nieuwe volgorde." } },
    { at: "16:20", h: { en: "Your guest gets a name on screen", nl: "Je gast krijgt een naam in beeld" }, p: { en: "Clara Frames puts it over your livestream with one click.", nl: "Clara Frames zet die met één klik over je livestream." } },
    { at: "16:55", h: { en: "The newsletter is on its way", nl: "De nieuwsbrief is onderweg" }, p: { en: "The best of today, sent to your listeners with Clara Campaigns.", nl: "Het beste van vandaag, naar je luisteraars verstuurd met Clara Campaigns." } },
  ],
  news: { en: "The fair returns to the market square this weekend", nl: "De kermis staat dit weekend weer op de markt" },
  newsP: { en: "The first rides open on Friday at four.", nl: "De eerste attracties openen vrijdag om vier uur." },
  live: { en: "Live on your site", nl: "Live op je site" },
  rows: [{ en: "News and weather", nl: "Nieuws en weer" }, { en: "Opening record", nl: "Openingsplaat" }, { en: "Interview", nl: "Interview" }, { en: "Ad break", nl: "Reclameblok" }, { en: "Listener request", nl: "Verzoekplaat" }],
  guest: { en: "Your guest", nl: "Jouw gast" }, role: { en: "Organiser of the fair", nl: "Organisator van de kermis" },
  mail: { en: "This week on air", nl: "Deze week op antenne" },
};

/** Pinned: scrolling runs the clock, and the four screens come forward one by one. */
export default function Hour({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const [s, setS] = useState(0);
  const [min, setMin] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const on = (e: Event) => {
      const p = (e as CustomEvent<number>).detail;
      setS(Math.min(3, Math.floor(p * 4)));
      const marks = [0, 11, 20, 55, 59], x = Math.min(3.999, p * 4), k = Math.floor(x);
      setMin(Math.round(marks[k] + (marks[k + 1] - marks[k]) * Math.max(0, (x - k - 0.55) / 0.45)));
    };
    el.addEventListener("progress", on);
    return () => el.removeEventListener("progress", on);
  }, []);
  const cls = (n: number) => `scr s${n} ${n === s ? "is" : n < s ? "gone" : "wait"}`;
  const d = String(min).padStart(2, "0");
  return (
    <section className="hour" ref={ref} data-p="pin" aria-labelledby="hour-h">
      <div className="hour-stick">
        <p className="ghost" aria-hidden="true">clara</p>
        <div className="wrap hour-in">
          <div className="hour-text">
            <h2 id="hour-h">{tx.h[lang]}</h2>
            <p className="clock" aria-hidden="true">16:<span className="roll" style={{ ["--d" as string]: +d[0] }}><i>{"0123456789".split("").map((x) => <b key={x}>{x}</b>)}</i></span><span className="roll" style={{ ["--d" as string]: +d[1] }}><i>{"0123456789".split("").map((x) => <b key={x}>{x}</b>)}</i></span></p>
            <ol className="hour-steps">
              {tx.steps.map((x, n) => <li key={x.at} className={n === s ? "is" : n < s ? "gone" : undefined}><h3>{x.h[lang]}</h3><p>{x.p[lang]}</p></li>)}
            </ol>
            <div className="ruler" aria-hidden="true"><i /><span>16:00</span><span>16:30</span><span>17:00</span></div>
          </div>
          <div className="screens marks" data-tilt aria-hidden="true">
            <div className={cls(0)}>
              <div className="sc-img"><Image src="/img/work/sinterklaas-genk.jpg" alt="" fill sizes="600px" /></div>
              <p className="sc-live"><span className="dot" />{tx.live[lang]}</p>
              <p className="sc-h">{tx.news[lang].split(" ").map((w, n) => <span key={n} style={{ ["--i" as string]: n }}>{w} </span>)}</p>
              <p>{tx.newsP[lang]}</p>
            </div>
            <div className={cls(1)}><ul>{tx.rows.map((r, n) => <li key={n} className={`r${n}`}>{r[lang]}</li>)}</ul></div>
            <div className={cls(2)}><Image src="/img/work/grk-studio.jpg" alt="" fill sizes="800px" /><div className="third on"><strong>{tx.guest[lang]}</strong><span>{tx.role[lang]}</span></div></div>
            <div className={cls(3)}>{[0, 1, 2, 3, 4].map((n) => <div className="env" key={n} style={{ ["--i" as string]: n }}><strong>{tx.mail[lang]}</strong><span>{tx.news[lang]}</span></div>)}</div>
          </div>
        </div>
        <p className="wrap hour-note">{ui.example[lang]}</p>
      </div>
    </section>
  );
}
