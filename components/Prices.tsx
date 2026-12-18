import type { Lang, T } from "@/lib/i18n";
import { billed, money, monthly, unit } from "@/lib/prices";
import type { Inc, Offer } from "@/lib/site";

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
          {o.includes && <Includes items={o.includes} lang={lang} />}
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
            <span>{o.name[lang]}{o.note[lang] && <em>{o.note[lang]}</em>}{o.includes && <Includes items={o.includes} lang={lang} />}</span>
            <b>{o.from && `${tx.from[lang]} `}{o.quote ? (lang === "nl" ? "Prijs op maat" : "Tailored price") : <>{money(monthly(o).amount, lang)} <small>{unit(monthly(o).unit, lang)}</small>{billed(o, lang) && <i>{billed(o, lang)}</i>}</>}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

const marks = {
  yes: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>,
  no: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>,
  term: <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /><path d="M8 4.8V8l2.3 1.6" /></svg>,
};
const said = { no: { en: "Not included", nl: "Niet inbegrepen" }, term: { en: "For a limited time or at extra cost", nl: "Tijdelijk of tegen meerkost" } };

/** Package lines with a tick (included), a cross (not included) or a clock (for a time, or later at extra cost). */
export function Includes({ items, lang }: { items: Inc[]; lang: Lang }) {
  return (
    <ul className="incl">
      {items.map((i) => {
        const k = i.k ?? "yes";
        return <li key={i.en} className={`k-${k}`}><span role="img" aria-label={k === "yes" ? undefined : said[k][lang]} aria-hidden={k === "yes" ? true : undefined}>{marks[k]}</span>{i[lang]}</li>;
      })}
    </ul>
  );
}
