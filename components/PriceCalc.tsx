"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { href, type Lang } from "@/lib/i18n";
import { money, prices as p } from "@/lib/prices";

type Pkg = { id: string; name: string; price: number; from?: boolean; support?: { en: string; nl: string } };
const pkgs: Pkg[] = [
  { id: "club", name: "Koodh Club", price: p.siteNonProfit },
  { id: "one", name: "Koodh One", price: p.siteOne },
  { id: "pro", name: "Koodh Pro", price: p.siteBusiness },
  { id: "plus", name: "Koodh Plus", price: p.sitePlus, support: { en: "first year included", nl: "eerste jaar inbegrepen" } },
  { id: "sig", name: "Koodh Signature", price: p.siteAllIn, from: true, support: { en: "3 years included", nl: "3 jaar inbegrepen" } },
];
const hosts = [
  { id: "lite", name: "Koodh Lite", month: p.hostingBasic / 3 },
  { id: "go", name: "Koodh to Go", month: p.hostingStandard / 3 },
  { id: "x", name: "Koodh Extreme Tweak", month: p.hostingPerformance / 3, from: true },
];
const pkgSub: Record<string, { en: string; nl: string }> = {
  club: { en: "For clubs and non-profits", nl: "Voor verenigingen en vzw’s" },
  one: { en: "One page", nl: "Eén pagina" },
  pro: { en: "Business website", nl: "Bedrijfswebsite" },
  plus: { en: "Pro + support and Claude", nl: "Pro + support en Claude" },
  sig: { en: "Fully custom", nl: "Volledig op maat" },
};
const hostSub: Record<string, { en: string; nl: string }> = {
  lite: { en: "Smaller site, daily backup", nl: "Kleinere site, dagelijkse back-up" },
  go: { en: "Fast, hourly backup", nl: "Snel, back-up elk uur" },
  x: { en: "Scales, Clara Content free", nl: "Schaalt mee, Clara Content gratis" },
};

const tx = {
  h: { en: "Not sure where to start? Work out your price", nl: "Weet je niet waar te beginnen? Bereken je prijs" },
  lead: { en: "Click what you need and see straight away what it costs.", nl: "Klik aan wat je nodig hebt en zie meteen wat het kost." },
  s0: { en: "Do you already have a website?", nl: "Heb je al een website?" },
  have: { en: "I already have a website", nl: "Ik heb al een website" },
  fresh: { en: "I need a completely new website", nl: "Ik heb een volledig nieuwe website nodig" },
  haveHelp: {
    en: "We look at your current site and move it to our servers, or rebuild it in a new design. What we need from you: access to your current hosting or a backup of your site, and access to where your domain is managed.",
    nl: "We bekijken je huidige site en zetten hem over naar onze servers, of bouwen hem opnieuw in een nieuw ontwerp. Wat we van je nodig hebben: toegang tot je huidige hosting of een back-up van je site, en toegang tot waar je domeinnaam beheerd wordt.",
  },
  freshHelp: {
    en: "We build your site from scratch. What we need from you: your logo and house style, your texts and photos (we can help with those), and what visitors should be able to do on your site.",
    nl: "We bouwen je site vanaf nul. Wat we van je nodig hebben: je logo en huisstijl, je teksten en foto’s (we helpen je daar ook mee) en wat bezoekers op je site moeten kunnen doen.",
  },
  keep: { en: "Keep my site, move it to Koodh", nl: "Mijn site houden en overzetten naar Koodh" },
  keepSub: { en: "Same design, on our servers", nl: "Zelfde ontwerp, op onze servers" },
  s1: { en: "Your website", nl: "Je website" },
  s1b: { en: "Or a new design", nl: "Of een nieuw ontwerp" },
  dq: { en: "Do you already have a domain name?", nl: "Heb je al een domeinnaam?" },
  dOwn: { en: "Yes, I manage it myself", nl: "Ja, die beheer ik zelf" },
  dOwnHelp: { en: "You keep your domain where it is. You point it to our servers, or give us access and we do it. No domain cost at Koodh; the SSL certificate is free.", nl: "Je domeinnaam blijft waar hij is. Je laat hem naar onze servers wijzen, of je geeft ons toegang en wij doen het. Geen domeinkost bij Koodh; het SSL-certificaat is gratis." },
  dBuy: { en: "No, Koodh buys it for me", nl: "Nee, Koodh koopt hem voor mij" },
  dBuyHelp: { en: "We register your .be, .nl or .eu domain in your name and manage it, with a free SSL certificate that we renew automatically.", nl: "We registreren je .be-, .nl- of .eu-domein op jouw naam en beheren het, met een gratis SSL-certificaat dat we automatisch verlengen." },
  s2: { en: "Extras", nl: "Extra’s" },
  s3: { en: "Hosting (your site needs it)", nl: "Hosting (je site heeft dit nodig)" },
  s4: { en: "Looking after it", nl: "Beheer en support" },
  shop: { en: "Webshop module", nl: "Webshopmodule" },
  lang: { en: "Extra languages", nl: "Extra talen" },
  pages: { en: "Extra pages", nl: "Extra pagina’s" },
  feats: { en: "Custom features", nl: "Functies op maat" },
  clara: { en: "Clara Content: manage your site and news yourself", nl: "Clara Content: je site en nieuws zelf beheren" },
  support: { en: "Website support contract", nl: "Supportcontract website" },
  once: { en: "One-off", nl: "Eenmalig" },
  month: { en: "Per month", nl: "Per maand" },
  year: { en: "Per year", nl: "Per jaar" },
  from: { en: "from", nl: "vanaf" },
  free: { en: "free", nl: "gratis" },
  incl: { en: "included", nl: "inbegrepen" },
  note: {
    en: "This is an indication. The final price depends on whether extra development is needed. Before we start you always get a fixed quote.",
    nl: "Dit is een indicatie. De uiteindelijke prijs hangt af van of er extra ontwikkeling bij komt kijken. Voor we beginnen krijg je altijd een vaste offerte.",
  },
  cta: { en: "Ask for this quote", nl: "Vraag deze offerte aan" },
  per: { en: "each", nl: "per stuk" },
  save: { en: "You save", nl: "Je bespaart" },
  saveTotal: { en: "Your total benefit", nl: "Je voordeel in totaal" },
  sClara: { en: "Clara Content free with Extreme Tweak", nl: "Clara Content gratis bij Extreme Tweak" },
  sShop: { en: "Webshop module free with Signature", nl: "Webshopmodule gratis bij Signature" },
  sSup1: { en: "Website support, first year", nl: "Supportcontract website, eerste jaar" },
  sSup3: { en: "Website support, 3 years", nl: "Supportcontract website, 3 jaar" },
  sClaude: { en: "One month of Claude as a gift", nl: "Een maand Claude cadeau" },
  perYear: { en: "per year", nl: "per jaar" },
  noSave: { en: "Tip: with Extreme Tweak, Clara Content is free, and Koodh Plus and Signature include website support.", nl: "Tip: bij Extreme Tweak is Clara Content gratis, en bij Koodh Plus en Signature zit het supportcontract website erbij." },
};

function Stepper({ value, set, label }: { value: number; set: (n: number) => void; label: string }) {
  return (
    <span className="stepper">
      <button type="button" aria-label={`${label} −`} onClick={() => set(Math.max(0, value - 1))} disabled={value === 0}>−</button>
      <output>{value}</output>
      <button type="button" aria-label={`${label} +`} onClick={() => set(Math.min(20, value + 1))}>+</button>
    </span>
  );
}

/** Click-together price estimate for a website: package, extras, hosting and care. */
export default function PriceCalc({ lang }: { lang: Lang }) {
  const [has, setHas] = useState<"new" | "have">("new");
  const [pkg, setPkg] = useState("pro");
  const [host, setHost] = useState("go");
  const [shop, setShop] = useState(false);
  const [langs, setLangs] = useState(0);
  const [pages, setPages] = useState(0);
  const [feats, setFeats] = useState(0);
  const [clara, setClara] = useState(true);
  const [support, setSupport] = useState(false);
  const [dom, setDom] = useState<"own" | "buy">("buy");
  const domain = dom === "buy";

  const keep = has === "have" && pkg === "keep";
  const claraFree = host === "x";
  const P: Pkg = keep ? { id: "keep", name: tx.keep[lang], price: p.migration } : pkgs.find((x) => x.id === pkg) ?? pkgs[2];
  const H = hosts.find((x) => x.id === host)!;

  const r = useMemo(() => {
    const once = P.price + (shop && pkg !== "sig" ? p.siteShop : 0) + langs * p.siteLanguage + pages * p.sitePage + feats * p.siteFeature;
    const fromOnce = !!P.from || pages > 0 || feats > 0;
    const month = H.month + (clara && !claraFree ? p.claraContent / 3 : 0) + (support && !P.support ? p.supportWebsite / 3 : 0);
    const year = domain ? p.domainBe : 0;
    return { once, fromOnce, month, fromMonth: !!H.from, year };
  }, [P, H, keep, pkg, shop, langs, pages, feats, clara, claraFree, support, domain]);

  const m = (n: number) => money(Math.round(n * 100) / 100, lang);
  const claudeMonth = Math.round((p.claudePro / 3) * 100) / 100;
  const saves = [
    claraFree && { k: tx.sClara[lang], v: p.claraContent * 4, t: `${m(p.claraContent / 3)} / ${lang === "nl" ? "mnd" : "mo"} · ${m(p.claraContent * 4)} ${tx.perYear[lang]}` },
    pkg === "sig" && shop && { k: tx.sShop[lang], v: p.siteShop },
    pkg === "plus" && { k: tx.sSup1[lang], v: p.supportWebsite * 4 },
    pkg === "sig" && { k: tx.sSup3[lang], v: p.supportWebsite * 12 },
    pkg === "sig" && { k: tx.sClaude[lang], v: claudeMonth },
  ].filter(Boolean) as { k: string; v: number; t?: string }[];
  const saveTotal = saves.reduce((a, x) => a + x.v, 0);
  const summary = [
    has === "have" ? tx.have[lang] : tx.fresh[lang], P.name, H.name,
    shop && tx.shop[lang],
    langs > 0 && `${langs}× ${tx.lang[lang]}`, pages > 0 && `${pages}× ${tx.pages[lang]}`, feats > 0 && `${feats}× ${tx.feats[lang]}`,
    (clara || claraFree) && "Clara Content", support && tx.support[lang], domain ? tx.dBuy[lang] : tx.dOwn[lang],
  ].filter(Boolean).join(", ");
  const msg = (lang === "nl" ? "Ik wil graag een offerte voor: " : "I’d like a quote for: ") + summary + ` (${tx.once[lang].toLowerCase()} ${r.fromOnce ? tx.from[lang] + " " : ""}${m(r.once)}, ${tx.month[lang].toLowerCase()} ${m(r.month)}).`;

  return (
    <section className="calc">
      <div className="wrap">
        <div className="calc-head"><h2>{tx.h[lang]}</h2><p>{tx.lead[lang]}</p></div>
        <div className="calc-grid">
          <div className="calc-opts">
            <fieldset>
              <legend>{tx.s0[lang]}</legend>
              <div className="calc-cards two">
                <label className={has === "new" ? "on" : undefined}><input type="radio" name="has" checked={has === "new"} onChange={() => { setHas("new"); if (pkg === "keep") setPkg("pro"); }} /><b>{tx.fresh[lang]}</b></label>
                <label className={has === "have" ? "on" : undefined}><input type="radio" name="has" checked={has === "have"} onChange={() => { setHas("have"); setPkg("keep"); }} /><b>{tx.have[lang]}</b></label>
              </div>
              <p className="calc-help">{has === "have" ? tx.haveHelp[lang] : tx.freshHelp[lang]}</p>
            </fieldset>
            <fieldset>
              <legend>{tx.s1[lang]}</legend>
              {has === "have" && (
                <div className="calc-cards keep">
                  <label className={pkg === "keep" ? "on" : undefined}>
                    <input type="radio" name="pkg" checked={pkg === "keep"} onChange={() => setPkg("keep")} />
                    <b>{tx.keep[lang]}</b><small>{tx.keepSub[lang]}</small><span>{m(p.migration)}</span>
                  </label>
                </div>
              )}
              {has === "have" && <p className="calc-sub">{tx.s1b[lang]}</p>}
              <div className="calc-cards pk">
                {pkgs.map((x) => (
                  <label key={x.id} className={pkg === x.id ? "on" : undefined}>
                    <input type="radio" name="pkg" checked={pkg === x.id} onChange={() => setPkg(x.id)} />
                    <b>{x.name}</b><small>{pkgSub[x.id][lang]}</small><span>{x.from ? `${tx.from[lang]} ` : ""}{m(x.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>{tx.s2[lang]}</legend>
              <label className="row"><input type="checkbox" checked={shop} onChange={(e) => setShop(e.target.checked)} /><span>{tx.shop[lang]}</span><em>{pkg === "sig" ? tx.free[lang] : m(p.siteShop)}</em></label>
              <div className="row"><span>{tx.lang[lang]}</span><Stepper value={langs} set={setLangs} label={tx.lang[lang]} /><em>{m(p.siteLanguage)} {lang === "nl" ? "per taal" : "per language"}</em></div>
              <div className="row"><span>{tx.pages[lang]}</span><Stepper value={pages} set={setPages} label={tx.pages[lang]} /><em>{tx.from[lang]} {m(p.sitePage)} {tx.per[lang]}</em></div>
              <div className="row"><span>{tx.feats[lang]}</span><Stepper value={feats} set={setFeats} label={tx.feats[lang]} /><em>{tx.from[lang]} {m(p.siteFeature)} {tx.per[lang]}</em></div>
            </fieldset>
            <fieldset>
              <legend>{tx.s3[lang]}</legend>
              <div className="calc-cards three">
                {hosts.map((x) => (
                  <label key={x.id} className={host === x.id ? "on" : undefined}>
                    <input type="radio" name="host" checked={host === x.id} onChange={() => setHost(x.id)} />
                    <b>{x.name}</b><small>{hostSub[x.id][lang]}</small><span>{x.from ? `${tx.from[lang]} ` : ""}{m(x.month)} / {lang === "nl" ? "mnd" : "mo"}</span>
                  </label>
                ))}
              </div>
              <label className="row"><input type="checkbox" checked={clara || claraFree} disabled={claraFree} onChange={(e) => setClara(e.target.checked)} /><span>{tx.clara[lang]}</span><em>{claraFree ? tx.free[lang] : `${m(p.claraContent / 3)} / ${lang === "nl" ? "mnd" : "mo"}`}</em></label>
            </fieldset>
            <fieldset>
              <legend>{tx.s4[lang]}</legend>
              <label className="row"><input type="checkbox" checked={support || !!P.support} disabled={!!P.support} onChange={(e) => setSupport(e.target.checked)} /><span>{tx.support[lang]}</span><em>{P.support ? P.support[lang] : `${m(p.supportWebsite / 3)} / ${lang === "nl" ? "mnd" : "mo"}`}</em></label>
            </fieldset>
            <fieldset>
              <legend>{tx.dq[lang]}</legend>
              <div className="calc-cards two">
                <label className={dom === "own" ? "on" : undefined}><input type="radio" name="dom" checked={dom === "own"} onChange={() => setDom("own")} /><b>{tx.dOwn[lang]}</b><span>{m(0)}</span></label>
                <label className={dom === "buy" ? "on" : undefined}><input type="radio" name="dom" checked={dom === "buy"} onChange={() => setDom("buy")} /><b>{tx.dBuy[lang]}</b><span>{m(p.domainBe)} / {lang === "nl" ? "jaar" : "year"}</span></label>
              </div>
              <p className="calc-help">{dom === "own" ? tx.dOwnHelp[lang] : tx.dBuyHelp[lang]}</p>
            </fieldset>
          </div>
          <aside className="calc-sum" aria-live="polite">
            <dl>
              <div><dt>{tx.once[lang]}</dt><dd>{r.fromOnce && <small>{tx.from[lang]} </small>}{m(r.once)}</dd></div>
              <div><dt>{tx.month[lang]}</dt><dd>{r.fromMonth && <small>{tx.from[lang]} </small>}{m(r.month)}</dd></div>
              {r.year > 0 && <div><dt>{tx.year[lang]}</dt><dd className="sm">{m(r.year)}</dd></div>}
            </dl>
            <div className="calc-save">
              <p className="sh">{tx.save[lang]}</p>
              {saves.length > 0 ? (
                <>
                  <ul>{saves.map((x) => <li key={x.k}><span>{x.k}</span><b>{x.t ?? m(x.v)}</b></li>)}</ul>
                  <p className="tot"><span>{tx.saveTotal[lang]}</span><b>{m(saveTotal)}</b></p>
                </>
              ) : <p className="tip">{tx.noSave[lang]}</p>}
            </div>
            <p className="calc-note">{tx.note[lang]}</p>
            <Link className="btn" href={href(lang, `/contact?topic=website&msg=${encodeURIComponent(msg)}`)}>{tx.cta[lang]}</Link>
          </aside>
        </div>
      </div>
      <div className="calc-bar" aria-hidden="true">
        <span><small>{tx.once[lang]}</small>{r.fromOnce && `${tx.from[lang]} `}{m(r.once)}</span>
        <span><small>{tx.month[lang]}</small>{r.fromMonth && `${tx.from[lang]} `}{m(r.month)}</span>
      </div>
    </section>
  );
}
