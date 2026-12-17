"use client";
import Link from "next/link";
import { useState } from "react";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const items = [
  { at: "16:00", en: "News and weather", nl: "Nieuws en weer" },
  { at: "16:04", en: "Opening record", nl: "Openingsplaat" },
  { at: "16:08", en: "Welcome, what’s coming up", nl: "Welkom, wat komt er straks" },
  { at: "16:11", en: "Interview with the fair’s organiser", nl: "Interview met de organisator van de kermis" },
  { at: "16:20", en: "Ad break", nl: "Reclameblok" },
  { at: "16:23", en: "Listener request", nl: "Verzoekplaat" },
];
const tx = {
  label: { en: "Type your station’s name", nl: "Typ de naam van je zender" },
  ph: { en: "Your station", nl: "Jouw zender" },
  cta: { en: "See Clara with your own station", nl: "Bekijk Clara met je eigen zender" },
  site: { en: "Your website", nl: "Je website" },
  show: { en: "The Afternoon Show", nl: "De Middagshow" },
  now: { en: "On air now", nl: "Nu op antenne" },
  news: { en: "The fair returns to the market square this weekend", nl: "De kermis staat dit weekend weer op de markt" },
  run: { en: "Your rundown", nl: "Je draaiboek" },
  next: { en: "Next item", nl: "Volgend item" },
  again: { en: "Start again", nl: "Opnieuw beginnen" },
};

/** Type a name and the same hour of radio appears on your website and in your rundown. */
export default function StationDemo({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [name, setName] = useState("");
  const [i, setI] = useState(1);
  const shown = name.trim() || tx.ph[lang];
  const last = i === items.length - 1;
  const query = name.trim() ? `?topic=radio&station=${encodeURIComponent(name.trim())}` : "?topic=radio";
  return (
    <div className="wrap hero-in">
      <div className="hero-text">
        {children}
        <div className="try">
          <label htmlFor="station">{tx.label[lang]}</label>
          <input id="station" value={name} onChange={(e) => setName(e.target.value)} placeholder={tx.ph[lang]} maxLength={28} autoComplete="off" />
          <Link className="btn" href={href(lang, `/contact${query}`)}>{tx.cta[lang]}</Link>
        </div>
      </div>
      <div className="demo">
        <section className="d-site" aria-label={tx.site[lang]}>
          <p className="d-name">{shown}</p>
          <div className="d-air">
            <p><span className="dot" aria-hidden="true" />{tx.now[lang]}</p>
            <p className="d-show">{tx.show[lang]}</p>
            <p key={i} className="d-now">{items[i][lang]}</p>
          </div>
          <p className="d-news">{tx.news[lang]}</p>
        </section>
        <section className="d-run" aria-label={tx.run[lang]}>
          <div className="d-head"><h2>{tx.run[lang]}</h2><button onClick={() => setI(last ? 0 : i + 1)}>{last ? tx.again[lang] : tx.next[lang]}</button></div>
          <ol>{items.map((x, n) => <li key={x.at} className={n < i ? "past" : n === i ? "now" : undefined} aria-current={n === i ? "step" : undefined}><time>{x.at}</time>{x[lang]}</li>)}</ol>
        </section>
        <p className="d-note">{ui.example[lang]}</p>
      </div>
    </div>
  );
}
