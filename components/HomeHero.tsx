"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import Iso from "./Iso";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

const items = [
  { k: "radio", to: "/clara/radio", img: "/img/work/grk-studio.jpg", en: "Radio stations", nl: "Radiozenders" },
  { k: "frames", to: "/clara/frames", img: "/img/work/studio-wonderland.jpg", en: "Livestreams", nl: "Livestreams" },
  { k: "campaigns", to: "/clara/campaigns", img: "/img/work/sinterklaas-genk.jpg", en: "Newsletters", nl: "Nieuwsbrieven" },
  { k: "websites", to: "/services/websites", img: "/img/work/dbnt-studio.jpg", en: "Websites", nl: "Websites" },
  { k: "m365", to: "/services/microsoft-365", img: "/img/work/servers.jpg", en: "Microsoft 365", nl: "Microsoft 365" },
];
const tx = {
  label: { en: "What we make", nl: "Wat we maken" },
  // headline with icons between the words
  h: { en: ["We build", "radio", "what your team", "team", "works with every day", "screen"], nl: ["Wij bouwen", "radio", "waar jouw team", "team", "elke dag mee werkt", "screen"] },
  sub: { en: "Websites and our own software, Clara, for radio stations, live events and businesses in the Netherlands and Belgium.", nl: "Websites en eigen software, Clara, voor radiozenders, live-evenementen en bedrijven in Nederland en België." },
  see: { en: "See what it costs", nl: "Bekijk wat het kost" },
  open: { en: "Open", nl: "Open" },
  n1: { en: "Clara products", nl: "Clara-producten" }, n2: { en: "countries", nl: "landen" },
  all: { en: "All services", nl: "Alle diensten" },
  role: { en: "Clara and websites", nl: "Clara en websites" },
  scroll: { en: "Scroll down", nl: "Scroll verder" },
  mailYou: { en: "Mail Yannick", nl: "Mail Yannick" },
};

export default function HomeHero({ lang }: { lang: Lang }) {
  const [on, setOn] = useState(0);
  const it = items[on];
  return (
    <section className="hh">
      <div className="hh-left">
        <div className="hh-card marks">
          <p className="tag">{tx.label[lang]}</p>
          <ul className="hh-list">
            {items.map((x, n) => (
              <li key={x.k}><button aria-pressed={n === on} onClick={() => setOn(n)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(n)}>{x[lang]}</button></li>
            ))}
          </ul>
          <Iso key={it.k} scene={it.k} className="hh-iso" />
          <Link href={href(lang, it.to)} className="hh-open" aria-label={`${tx.open[lang]}: ${it[lang]}`}><Icon name="expand" /></Link>
          <dl className="hh-nums"><div><dt>3</dt><dd>{tx.n1[lang]}</dd></div><div><dt>2</dt><dd>{tx.n2[lang]}</dd></div></dl>
          <Link className="hh-all" href={href(lang, "/services")}>{tx.all[lang]}</Link>
        </div>
        <p className="hh-scroll" aria-hidden="true">{tx.scroll[lang]}</p>
      </div>
      <div className="hh-right">
        {items.map((x, n) => <Image key={x.k} src={x.img} alt="" fill priority={n === 0} sizes="(max-width: 900px) 100vw, 60vw" className={n === on ? "on" : undefined} />)}
        <div className="hh-text">
          <h1 className="hh-h">{tx.h[lang].map((t, n) => {
            if (n % 2) return null;
            const words = t.split(" "), last = words.pop();
            return <span key={n} className="w"><span style={{ ["--i" as string]: n }}>{words.length ? words.join(" ") + " " : ""}<span className="nb">{last}<Icon name={tx.h[lang][n + 1]} /></span>{" "}</span></span>;
          })}</h1>
          <p className="hh-sub">{tx.sub[lang]}</p>
          <Link className="btn" href={href(lang, "/pricing")}>{tx.see[lang]}</Link>
        </div>
        <div className="chip">
          <Image src="/img/team/yannick.jpg" alt="" width={96} height={96} />
          <p><strong>Yannick Gijbels</strong><span>{tx.role[lang]}</span></p>
          <a href={`mailto:${site.email}`} aria-label={tx.mailYou[lang]}><Icon name="mail" /></a>
        </div>
      </div>
    </section>
  );
}
