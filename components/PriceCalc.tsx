"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { href, type Lang } from "@/lib/i18n";
import { money, prices as p } from "@/lib/prices";
import { claras } from "@/lib/site";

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
  lead: { en: "Pick what you want a price for, or start from one of our combinations. You see the total and your benefits straight away.", nl: "Kies waarvoor je een prijs wilt, of vertrek van een van onze combinaties. Je ziet meteen het totaal en je voordelen." },
  combosH: { en: "Start from a combination", nl: "Vertrek van een combinatie" },
  wantH: { en: "What do you want a price for?", nl: "Waarvoor wil je een prijs?" },
  wSite: { en: "Website", nl: "Website" },
  wClara: { en: "Clara", nl: "Clara" },
  wM365: { en: "Microsoft 365", nl: "Microsoft 365" },
  wSig: { en: "E-mail signatures", nl: "Mailhandtekeningen" },
  wClaude: { en: "Claude", nl: "Claude" },
  claraH: { en: "Which Clara do you need?", nl: "Welke Clara heb je nodig?" },
  contentNoSite: { en: "Only with a website by Koodh.", nl: "Alleen bij een website van Koodh." },
  contentFree: { en: "Free with Koodh Extreme Tweak.", nl: "Gratis bij Koodh Extreme Tweak." },
  contentHint: { en: "Free if you pick Koodh Extreme Tweak.", nl: "Gratis als je Koodh Extreme Tweak kiest." },
  m365H: { en: "Microsoft 365", nl: "Microsoft 365" },
  users: { en: "Users", nl: "Gebruikers" },
  sigH: { en: "E-mail signatures with Xink", nl: "Mailhandtekeningen met Xink" },
  sigHelp: { en: "From 10 users; each extra user is added on top.", nl: "Vanaf 10 gebruikers; elke extra gebruiker komt erbij." },
  claudeH: { en: "Claude", nl: "Claude" },
  seats: { en: "People", nl: "Personen" },
  why: { en: "Why this combination", nl: "Waarom deze combinatie" },
  perksH: { en: "You also get", nl: "Daarbij krijg je ook" },
  pWeekend: { en: "Support also at the weekend", nl: "Support ook in het weekend" },
  pMcp: { en: "A Claude MCP connection to your website", nl: "Een MCP-koppeling met Claude voor je website" },
  pPrio: { en: "Higher priority for your e-mails", nl: "Hogere prioriteit bij je mails" },
  pMail: { en: "Your site’s mails go out through Microsoft 365, linked to your website and secure", nl: "De mails van je site gaan via Microsoft 365, gekoppeld aan je website en veilig" },
  pClaudeSite: { en: "Ask Claude to change something on your website, also on the go", nl: "Vraag Claude om iets aan te passen op je website, ook onderweg" },
  pClaudeM365: { en: "Claude can link to your Microsoft 365: mail, calendar and files", nl: "Claude kan koppelen met je Microsoft 365: mail, agenda en bestanden" },
  pSig: { en: "The same signature for every colleague, with your banner", nl: "Dezelfde handtekening voor elke collega, met je banner" },
  pUnique: { en: "A unique design, no template", nl: "Uniek ontwerp, geen sjabloon" },
  pUser: { en: "per user / mo", nl: "per gebruiker / mnd" },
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
      <button type="button" aria-label={`${label} +`} onClick={() => set(Math.min(300, value + 1))}>+</button>
    </span>
  );
}

const m365s = [
  { id: "basic", name: "Business Basic", price: p.m365Basic, sub: { en: "Mail, Teams, OneDrive", nl: "Mail, Teams, OneDrive" } },
  { id: "std", name: "Business Standard", price: p.m365Standard, sub: { en: "+ desktop apps", nl: "+ desktopapps" } },
  { id: "prem", name: "Business Premium", price: p.m365Premium, sub: { en: "+ device management, security", nl: "+ toestelbeheer, beveiliging" } },
];
const claudes = [
  { id: "pro", name: "Claude Pro", price: p.claudePro, min: 1, sub: { en: "One person", nl: "Eén persoon" } },
  { id: "team", name: "Claude Team", price: p.claudeTeam, min: 2, sub: { en: "From 2 people", nl: "Vanaf 2 personen" } },
  { id: "teamp", name: "Team Premium", price: p.claudeTeamPremium, min: 2, sub: { en: "Heavy use", nl: "Intensief gebruik" } },
  { id: "max", name: "Claude Max", price: p.claudeMax, min: 1, sub: { en: "Very heavy use", nl: "Heel intensief" } },
];
const claraText = (n: string) => claras.find((c) => c.name === n)!.text;
const claraAdds = [
  { id: "campaigns", name: "Clara Campaigns", price: p.claraCampaigns },
  { id: "frames", name: "Clara Frames", price: p.claraFrames },
  { id: "radio", name: "Clara Radio", price: p.claraRadio },
  { id: "monitor", name: "Clara Monitor", price: p.claraMonitor },
];

export type Preset = {
  has?: "new" | "have" | "none"; pkg?: string; host?: string; clara?: boolean;
  m365?: string; m365Users?: number; claude?: string; claudeSeats?: number; xink?: number; adds?: string[];
};
type T2 = { en: string; nl: string };
export const combos: { id: string; name: T2; why: T2; preset: Preset }[] = [
  {
    id: "full", name: { en: "The full experience", nl: "De volledige ervaring" },
    why: {
      en: "A website, Clara, Microsoft 365 and Claude working together. Microsoft 365 sends your site’s mails to your customers, linked to your website and secure. Claude makes quick changes to your website when you ask, and links your Microsoft 365 to your other tools.",
      nl: "Een website, Clara, Microsoft 365 en Claude die samenwerken. Microsoft 365 verstuurt de mails van je site naar je klanten, gekoppeld aan je website en veilig. Claude past snel iets aan op je website als je dat vraagt, en maakt koppelingen tussen je Microsoft 365 en je andere programma’s.",
    },
    preset: { has: "new", pkg: "plus", host: "go", clara: true, m365: "std", m365Users: 5, claude: "team", claudeSeats: 5, xink: 0, adds: ["campaigns"] },
  },
  {
    id: "radio", name: { en: "Radio and broadcast", nl: "Radio en broadcast" },
    why: {
      en: "Your station’s website with Clara Radio for the schedule and rundowns, and Clara Frames for graphics in your livestream.",
      nl: "De website van je zender met Clara Radio voor programmering en draaiboeken, en Clara Frames voor graphics in je livestream.",
    },
    preset: { has: "new", pkg: "pro", host: "go", clara: true, m365: "none", claude: "none", xink: 0, adds: ["radio", "frames"] },
  },
  {
    id: "start", name: { en: "Online fast", nl: "Snel online" },
    why: {
      en: "A one-pager with your own e-mail address through Microsoft 365. Small to start, easy to grow.",
      nl: "Een onepager met je eigen e-mailadres via Microsoft 365. Klein om te starten, makkelijk om uit te breiden.",
    },
    preset: { has: "new", pkg: "one", host: "lite", clara: true, m365: "basic", m365Users: 1, claude: "none", xink: 0, adds: [] },
  },
  {
    id: "office", name: { en: "Office without a new website", nl: "Kantoor, zonder nieuwe website" },
    why: {
      en: "Microsoft 365 for your team, one e-mail signature for everyone, and Claude to take work off your hands.",
      nl: "Microsoft 365 voor je team, één e-mailhandtekening voor iedereen en Claude om werk uit handen te nemen.",
    },
    preset: { has: "none", m365: "std", m365Users: 10, claude: "team", claudeSeats: 3, xink: 10, adds: [] },
  },
];

/** Click-together price estimate: website, hosting, Clara, Microsoft 365, signatures and Claude, or a ready-made combination. */
export default function PriceCalc({ lang, preset }: { lang: Lang; preset?: Preset }) {
  const [has, setHas] = useState<"new" | "have" | "none">(preset?.has ?? "new");
  const [pkg, setPkg] = useState(preset?.pkg ?? "pro");
  const [host, setHost] = useState(preset?.host ?? "go");
  const [m365, setM365] = useState(preset?.m365 ?? "none");
  const [m365Users, setM365Users] = useState(preset?.m365Users ?? 1);
  const [claude, setClaude] = useState(preset?.claude ?? "none");
  const [claudeSeats, setClaudeSeats] = useState(preset?.claudeSeats ?? 1);
  const [xink, setXink] = useState(preset?.xink ?? 0);
  const [adds, setAdds] = useState<string[]>(preset?.adds ?? []);
  const [combo, setCombo] = useState("");
  const [showClara, setShowClara] = useState((preset?.adds ?? []).length > 0 || (preset?.has !== "none" && (preset?.clara ?? false)));
  const [shop, setShop] = useState(false);
  const [langs, setLangs] = useState(0);
  const [pages, setPages] = useState(0);
  const [feats, setFeats] = useState(0);
  const [clara, setClara] = useState(preset?.clara ?? true);
  const [support, setSupport] = useState(false);
  const [dom, setDom] = useState<"own" | "buy">("buy");
  const domain = dom === "buy";

  const site = has !== "none";
  const apply = (c: (typeof combos)[number]) => {
    const q = c.preset; setCombo(c.id);
    setHas(q.has ?? "new"); if (q.pkg) setPkg(q.pkg); if (q.host) setHost(q.host); setClara(q.clara ?? true);
    setM365(q.m365 ?? "none"); setM365Users(q.m365Users ?? 1); setClaude(q.claude ?? "none"); setClaudeSeats(q.claudeSeats ?? 1);
    setXink(q.xink ?? 0); setAdds(q.adds ?? []); setShowClara((q.adds ?? []).length > 0 || (q.has !== "none" && (q.clara ?? true))); setShop(false); setLangs(0); setPages(0); setFeats(0); setSupport(false);
  };
  const M = m365s.find((x) => x.id === m365);
  const C = claudes.find((x) => x.id === claude);
  const seats = C ? Math.max(C.min, claudeSeats) : 0;
  const xinkMonth = xink > 0 ? p.xink10 / 3 + Math.max(0, xink - 10) * (p.xinkExtra / 3) : 0;
  const addsMonth = claraAdds.filter((a) => adds.includes(a.id)).reduce((t, a) => t + a.price / 3, 0);
  const keep = has === "have" && pkg === "keep";
  const claraFree = host === "x";
  const P: Pkg = keep ? { id: "keep", name: tx.keep[lang], price: p.migration } : pkgs.find((x) => x.id === pkg) ?? pkgs[2];
  const H = hosts.find((x) => x.id === host)!;

  const r = useMemo(() => {
    const once = site ? P.price + (shop && pkg !== "sig" ? p.siteShop : 0) + langs * p.siteLanguage + pages * p.sitePage + feats * p.siteFeature : 0;
    const fromOnce = site && (!!P.from || pages > 0 || feats > 0);
    const siteMonth = site ? H.month + (clara && !claraFree ? p.claraContent / 3 : 0) + (support && !P.support ? p.supportWebsite / 3 : 0) : 0;
    const month = siteMonth + addsMonth + (M ? (M.price / 3) * m365Users : 0) + (C ? (C.price / 3) * seats : 0) + xinkMonth;
    const year = site && domain ? p.domainBe : 0;
    return { once, fromOnce, month, fromMonth: site && !!H.from, year };
  }, [site, P, H, keep, pkg, shop, langs, pages, feats, clara, claraFree, support, domain, addsMonth, M, m365Users, C, seats, xinkMonth]);

  const m = (n: number) => money(Math.round(n * 100) / 100, lang);
  const claudeMonth = Math.round((p.claudePro / 3) * 100) / 100;
  const saves = !site ? [] : [
    claraFree && { k: tx.sClara[lang], v: p.claraContent * 4, t: `${m(p.claraContent / 3)} / ${lang === "nl" ? "mnd" : "mo"} · ${m(p.claraContent * 4)} ${tx.perYear[lang]}` },
    pkg === "sig" && shop && { k: tx.sShop[lang], v: p.siteShop },
    pkg === "plus" && { k: tx.sSup1[lang], v: p.supportWebsite * 4 },
    pkg === "sig" && { k: tx.sSup3[lang], v: p.supportWebsite * 12 },
    pkg === "sig" && { k: tx.sClaude[lang], v: claudeMonth },
  ].filter(Boolean) as { k: string; v: number; t?: string }[];
  const saveTotal = saves.reduce((a, x) => a + x.v, 0);
  const perks = [
    site && !keep && tx.pUnique[lang],
    site && (pkg === "plus" || pkg === "sig") && tx.pWeekend[lang],
    site && (pkg === "plus" || pkg === "sig") && tx.pMcp[lang],
    site && (pkg === "plus" || pkg === "sig") && tx.pPrio[lang],
    site && M && tx.pMail[lang],
    site && C && tx.pClaudeSite[lang],
    M && C && tx.pClaudeM365[lang],
    M && xink > 0 && tx.pSig[lang],
  ].filter(Boolean) as string[];
  const summary = [
    ...(site ? [
      has === "have" ? tx.have[lang] : tx.fresh[lang], P.name, H.name,
      shop && tx.shop[lang],
      langs > 0 && `${langs}× ${tx.lang[lang]}`, pages > 0 && `${pages}× ${tx.pages[lang]}`, feats > 0 && `${feats}× ${tx.feats[lang]}`,
      (clara || claraFree) && "Clara Content", support && tx.support[lang], domain ? tx.dBuy[lang] : tx.dOwn[lang],
    ] : []),
    ...claraAdds.filter((a) => adds.includes(a.id)).map((a) => a.name),
    M && `Microsoft 365 ${M.name} × ${m365Users}`, xink > 0 && `${lang === "nl" ? "Mailhandtekeningen" : "E-mail signatures"} × ${xink}`, C && `${C.name} × ${seats}`,
  ].filter(Boolean).join(", ");
  const msg = (lang === "nl" ? "Ik wil graag een offerte voor: " : "I’d like a quote for: ") + summary + ` (${tx.once[lang].toLowerCase()} ${r.fromOnce ? tx.from[lang] + " " : ""}${m(r.once)}, ${tx.month[lang].toLowerCase()} ${m(r.month)}).`;

  return (
    <section className="calc">
      <div className="wrap">
        <div className="calc-head"><h2>{tx.h[lang]}</h2><p>{tx.lead[lang]}</p></div>
        <div className="calc-grid">
          <div className="calc-opts">
            <fieldset>
              <legend>{tx.combosH[lang]}</legend>
              <div className="calc-combos">
                {combos.map((c) => <button type="button" key={c.id} className={combo === c.id ? "on" : undefined} onClick={() => apply(c)}><b>{c.name[lang]}</b><small>{c.why[lang].split(".")[0]}.</small></button>)}
              </div>
            </fieldset>
            <fieldset>
              <legend>{tx.wantH[lang]}</legend>
              <div className="calc-chips">
                {[
                  { k: "site", t: tx.wSite[lang], on: site, set: () => { setCombo(""); setHas(site ? "none" : "new"); if (pkg === "keep") setPkg("pro"); } },
                  { k: "clara", t: tx.wClara[lang], on: showClara, set: () => { setCombo(""); if (showClara) { setAdds([]); setClara(false); } else if (site) setClara(true); setShowClara(!showClara); } },
                  { k: "m365", t: tx.wM365[lang], on: m365 !== "none", set: () => { setCombo(""); setM365(m365 !== "none" ? "none" : "std"); } },
                  { k: "sig", t: tx.wSig[lang], on: xink > 0, set: () => { setCombo(""); setXink(xink > 0 ? 0 : 10); } },
                  { k: "claude", t: tx.wClaude[lang], on: claude !== "none", set: () => { setCombo(""); setClaude(claude !== "none" ? "none" : "team"); setClaudeSeats(Math.max(2, claudeSeats)); } },
                ].map((c) => <button type="button" key={c.k} aria-pressed={c.on} onClick={c.set}>{c.on ? "✓ " : "+ "}{c.t}</button>)}
              </div>
            </fieldset>
            {site && (<>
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
            </>)}
            {showClara && (
              <fieldset>
                <legend>{tx.claraH[lang]}</legend>
                <label className={`row clara-row${site ? "" : " off"}`}><input type="checkbox" checked={site && (clara || claraFree)} disabled={!site || claraFree} onChange={(e) => setClara(e.target.checked)} /><span>Clara Content<small>{claraText("Clara Content")[lang]}. {!site ? tx.contentNoSite[lang] : claraFree ? tx.contentFree[lang] : tx.contentHint[lang]}</small></span><em>{!site ? "–" : claraFree ? tx.free[lang] : `${m(p.claraContent / 3)} / ${lang === "nl" ? "mnd" : "mo"}`}</em></label>
                {claraAdds.map((a) => (
                  <label className="row clara-row" key={a.id}><input type="checkbox" checked={adds.includes(a.id)} onChange={(e) => setAdds(e.target.checked ? [...adds, a.id] : adds.filter((x) => x !== a.id))} /><span>{a.name}<small>{claraText(a.name)[lang]}</small></span><em>{m(a.price / 3)} / {lang === "nl" ? "mnd" : "mo"}</em></label>
                ))}
              </fieldset>
            )}
            {m365 !== "none" && (
              <fieldset>
                <legend>{tx.m365H[lang]}</legend>
                <div className="calc-cards three">
                  {m365s.map((x) => (
                    <label key={x.id} className={m365 === x.id ? "on" : undefined}>
                      <input type="radio" name="m365" checked={m365 === x.id} onChange={() => setM365(x.id)} />
                      <b>{x.name}</b><small>{x.sub[lang]}</small><span>{m(x.price / 3)} <small>{tx.pUser[lang]}</small></span>
                    </label>
                  ))}
                </div>
                <div className="row"><span>{tx.users[lang]}</span><Stepper value={m365Users} set={(n) => setM365Users(Math.max(1, n))} label={tx.users[lang]} /><em /></div>
              </fieldset>
            )}
            {xink > 0 && (
              <fieldset>
                <legend>{tx.sigH[lang]}</legend>
                <div className="row"><span>{tx.users[lang]}</span><Stepper value={xink} set={(n) => setXink(Math.max(10, n))} label={tx.users[lang]} /><em>{m(p.xink10 / 3)} / {lang === "nl" ? "mnd" : "mo"} {lang === "nl" ? "voor 10" : "for 10"}, +{m(p.xinkExtra / 3)}</em></div>
                <p className="calc-sub">{tx.sigHelp[lang]}</p>
              </fieldset>
            )}
            {claude !== "none" && (
              <fieldset>
                <legend>{tx.claudeH[lang]}</legend>
                <div className="calc-cards pk4">
                  {claudes.map((x) => (
                    <label key={x.id} className={claude === x.id ? "on" : undefined}>
                      <input type="radio" name="claude" checked={claude === x.id} onChange={() => setClaude(x.id)} />
                      <b>{x.name}</b><small>{x.sub[lang]}</small><span>{m(x.price / 3)} <small>{tx.pUser[lang]}</small></span>
                    </label>
                  ))}
                </div>
                <div className="row"><span>{tx.seats[lang]}</span><Stepper value={seats} set={(n) => setClaudeSeats(Math.max(C?.min ?? 1, n))} label={tx.seats[lang]} /><em /></div>
              </fieldset>
            )}
          </div>
          <aside className="calc-sum" aria-live="polite">
            <dl>
              <div><dt>{tx.once[lang]}</dt><dd>{r.fromOnce && <small>{tx.from[lang]} </small>}{m(r.once)}</dd></div>
              <div><dt>{tx.month[lang]}</dt><dd>{r.fromMonth && <small>{tx.from[lang]} </small>}{m(r.month)}</dd></div>
              {r.year > 0 && <div><dt>{tx.year[lang]}</dt><dd className="sm">{m(r.year)}</dd></div>}
            </dl>
            {combo && <div className="calc-why"><p className="sh">{tx.why[lang]}</p><p>{combos.find((c) => c.id === combo)!.why[lang]}</p></div>}
            <div className="calc-save">
              <p className="sh">{tx.save[lang]}</p>
              {saves.length > 0 ? (
                <>
                  <ul>{saves.map((x) => <li key={x.k}><span>{x.k}</span><b>{x.t ?? m(x.v)}</b></li>)}</ul>
                  <p className="tot"><span>{tx.saveTotal[lang]}</span><b>{m(saveTotal)}</b></p>
                </>
              ) : <p className="tip">{tx.noSave[lang]}</p>}
            </div>
            {perks.length > 0 && <div className="calc-perks"><p className="sh">{tx.perksH[lang]}</p><ul>{perks.map((x) => <li key={x}>{x}</li>)}</ul></div>}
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
