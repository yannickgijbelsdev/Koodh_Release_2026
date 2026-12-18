import type { Lang } from "@/lib/i18n";
import { money, prices as p, unit } from "@/lib/prices";
import { sla } from "@/lib/sla";

const tx = {
  h: { en: "Our SLA: what you can count on", nl: "Onze SLA: waar je op kunt rekenen" },
  lead: {
    en: "An SLA is our written promise: how well your site keeps running and how fast we act when it doesn’t. It comes with every support contract.",
    nl: "Een SLA is onze belofte op papier: hoe goed je site blijft draaien en hoe snel we ingrijpen als dat niet zo is. Je krijgt hem bij elk supportcontract.",
  },
  stats: [
    { k: { en: "Response to an outage", nl: "Reactie bij een storing" }, v: (l: Lang) => sla.incident[l] },
    { k: { en: "Answer to a question", nl: "Antwoord op een vraag" }, v: (l: Lang) => sla.question[l] },
  ],
  reach: { en: "Support by e-mail", nl: "Support via mail" },
  whatH: { en: "What is in it", nl: "Wat zit erin" },
  howH: { en: "How it works when something breaks", nl: "Zo werkt het bij een storing" },
  contracts: [
    {
      name: { en: "Hosting support contract", nl: "Supportcontract hosting" },
      amount: p.supportHosting,
      items: [
        { en: "Your hosting followed up and updated", nl: "Opvolging en updates van je hostingomgeving" },
        { en: "Monitoring of your site", nl: "Monitoring van je site" },
        { en: "Recovery when something fails", nl: "Herstel bij storingen" },
        { en: "Priority for your questions", nl: "Voorrang bij je vragen" },
      ],
    },
    {
      name: { en: "Website support contract", nl: "Supportcontract website" },
      amount: p.supportWebsite,
      items: [
        { en: "Technical maintenance and updates", nl: "Technisch onderhoud en updates" },
        { en: "Small content changes", nl: "Kleine inhoudelijke aanpassingen" },
        { en: "Priority for questions and problems", nl: "Voorrang bij vragen of problemen" },
      ],
    },
  ],
  steps: [
    { en: "Our monitoring sees it, or you mail us.", nl: "Onze monitoring ziet het, of je mailt ons." },
    { en: "If your site is down, Belgium takes over with the reserve copy.", nl: "Ligt je site plat, dan neemt België het over met de reservekopie." },
    { en: `We are on it ${sla.incident.en}.`, nl: `We zijn er ${sla.incident.nl} mee bezig.` },
    { en: "We fix the Netherlands, and your site runs from Veghel again.", nl: "We zetten Nederland weer recht, en je site draait weer vanuit Veghel." },
  ],
  extraH: { en: "Without a contract", nl: "Zonder contract" },
  extra: [
    { name: { en: "Remote support", nl: "Ondersteuning op afstand" }, amount: p.remoteHour },
    { name: { en: "Urgent visit on site", nl: "Spoedinterventie op locatie" }, amount: p.onsiteHour },
  ],
};

/** What our SLA promises, what the support contracts include, and what happens during an outage. */
export default function Sla({ lang }: { lang: Lang }) {
  return (
    <section className="sla" id="sla">
      <div className="wrap">
        <div className="sla-head"><h2>{tx.h[lang]}</h2><p>{tx.lead[lang]}</p></div>
        <dl className="sla-stats">
          {tx.stats.map((s) => <div key={s.k.en} data-in><dt>{s.k[lang]}</dt><dd>{s.v(lang)}</dd></div>)}
          <div data-in><dt>{tx.reach[lang]}</dt><dd className="sm"><a href={`mailto:${sla.email}`}>{sla.email}</a></dd></div>
        </dl>
        <div className="sla-grid">
          <div>
            <h3>{tx.whatH[lang]}</h3>
            <ul className="sla-contracts">
              {tx.contracts.map((c) => (
                <li key={c.name.en}>
                  <p className="nm">{c.name[lang]}<b>{money(c.amount, lang)} <small>{unit("quarter", lang)}</small></b></p>
                  <ul>{c.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul>
                </li>
              ))}
            </ul>
            <p className="sla-extra"><span>{tx.extraH[lang]}:</span> {tx.extra.map((e, n) => <span key={e.name.en}>{n > 0 && " · "}{e.name[lang]} {money(e.amount, lang)} {unit("hour", lang)}</span>)}</p>
          </div>
          <div>
            <h3>{tx.howH[lang]}</h3>
            <ol className="sla-steps">{tx.steps.map((s) => <li key={s.en}>{s[lang]}</li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}
