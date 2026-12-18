import type { Lang, T } from "@/lib/i18n";
import { billed, money, monthly, unit } from "@/lib/prices";
import type { Offer } from "@/lib/site";

const tx = {
  from: { en: "From", nl: "Vanaf" },
  extras: { en: "Extras", nl: "Extra’s" },
};

/** The main prices of one page: name, amount, what it is billed per, what you get. */
export function PriceCards({ offers, lang }: { offers: Offer[]; lang: Lang }) {
  const anyFrom = offers.some((o) => o.from);
  return (
    <ul className="pcards">
      {offers.map((o) => (
        <li key={o.name.en} data-in>
          <h3>{o.name[lang]}</h3>
          {anyFrom && <p className="from-l">{o.from ? tx.from[lang] : "\u00a0"}</p>}
          <p className="amount"><span>{money(monthly(o).amount, lang)}</span></p>
          <p className="per">{unit(monthly(o).unit, lang)}</p>
          {billed(o, lang) && <p className="billed">{billed(o, lang)}</p>}
          {o.note[lang] && <p className="what">{o.note[lang]}</p>}
          {o.includes && <ul className="incl">{o.includes.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul>}
        </li>
      ))}
    </ul>
  );
}

/** Smaller add-ons as a two-column list: name left, price right. */
export function PriceExtras({ offers, lang, title }: { offers: Offer[]; lang: Lang; title?: T }) {
  return (
    <div className="pextras">
      <h3>{(title ?? tx.extras)[lang]}</h3>
      <ul>
        {offers.map((o) => (
          <li key={o.name.en}>
            <span>{o.name[lang]}{o.note[lang] && <em>{o.note[lang]}</em>}</span>
            <b>{o.from && `${tx.from[lang]} `}{o.quote ? (lang === "nl" ? "Prijs op maat" : "Tailored price") : <>{money(monthly(o).amount, lang)} <small>{unit(monthly(o).unit, lang)}</small>{billed(o, lang) && <i>{billed(o, lang)}</i>}</>}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
