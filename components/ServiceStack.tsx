import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import type { Page } from "@/lib/site";

const tx = {
  ok: { en: "Fine", nl: "Goed" }, wait: { en: "Can wait", nl: "Kan wachten" }, fix: { en: "Fix now", nl: "Nu herstellen" },
  rows: [{ en: "Sign-in", nl: "Aanmelden" }, { en: "Licences", nl: "Licenties" }, { en: "Backups", nl: "Back-ups" }, { en: "Mail delivery", nl: "Mailbezorging" }],
  b1: { en: "Open day on Saturday", nl: "Zaterdag opendeurdag" }, b2: { en: "We’re hiring", nl: "We zoeken een collega" },
  role: { en: "Sales", nl: "Verkoop" },
  ask: { en: "Make a draft quote for this customer", nl: "Maak een conceptofferte voor deze klant" },
  done: { en: "The draft is ready. Shall I show it?", nl: "Het concept staat klaar. Zal ik het tonen?" },
};

/** Each service has a small scene that plays once when its card arrives, and again on hover. */
function Scene({ slug, lang }: { slug: string; lang: Lang }) {
  if (slug === "websites") return <div className="sn sn-web"><i className="a" /><i className="b" /><i className="c" /><i className="d" /><i className="e" /></div>;
  if (slug === "microsoft-365") return <ul className="sn sn-check">{tx.rows.map((r, n) => { const k = (["ok", "wait", "ok", "fix"] as const)[n]; return <li key={n} style={{ ["--i" as string]: n }}>{r[lang]}<b className={k}>{tx[k][lang]}</b></li>; })}</ul>;
  if (slug === "email-signatures") return <div className="sn sn-sig"><p><strong>Noor Claes</strong><br />{tx.role[lang]}</p><div className="flip"><b>{tx.b1[lang]}</b><b>{tx.b2[lang]}</b></div></div>;
  return <div className="sn sn-chat"><p className="me">{[...tx.ask[lang]].map((c, n) => <span key={n} style={{ ["--i" as string]: n }}>{c}</span>)}</p><p className="it">{tx.done[lang]}</p></div>;
}

export default function ServiceStack({ items, lang }: { items: Page[]; lang: Lang }) {
  return (
    <ul className="stack">
      {items.map((p, n) => (
        <li key={p.slug} data-p="out" style={{ ["--n" as string]: n }}>
          <Link href={href(lang, `/services/${p.slug}`)} className={`card k${n}`} data-in>
            <div><h3>{p.name[lang]}</h3><p>{p.title[lang]}</p><strong>{p.offers[0].price[lang]}</strong></div>
            <div aria-hidden="true"><Scene slug={p.slug} lang={lang} /></div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
