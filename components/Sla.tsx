import type { Lang } from "@/lib/i18n";
import { money, prices as p, unit } from "@/lib/prices";
import { sla } from "@/lib/sla";
import SlaHow from "./SlaHow";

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
  incl: { en: "Both contracts are included with a Website All-in or any custom-built website.", nl: "Beide contracten zijn inbegrepen bij een Website All-in of een website die we op maat bouwen." },
  howH: { en: "What we do when something breaks", nl: "Wat we doen bij een storing" },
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
            <p className="sla-incl">{tx.incl[lang]}</p>
          </div>
          <SlaHow lang={lang} title={tx.howH[lang]} />
        </div>
      </div>
    </section>
  );
}
