import type { Metadata } from "next";
import Link from "next/link";
import { href } from "@/lib/i18n";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { products, services } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "What everything costs", nl: "Wat alles kost" },
  lead: { en: "If your situation is different, you get a fixed quote before we start.", nl: "Is jouw situatie anders, dan krijg je een vaste offerte voordat we beginnen." },
  seoText: { en: "All prices for Clara, Microsoft 365, e-mail signatures and Claude by Koodh.", nl: "Alle prijzen voor Clara, Microsoft 365, e-mailhandtekeningen en Claude van Koodh." },
  ask: { en: "Ask a question", nl: "Stel een vraag" },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/pricing", ui.pricing, tx.seoText); }

export default async function Pricing({ params }: LangProps) {
  const lang = await getLang(params);
  const groups = [{ h: "Clara", dir: "clara", items: products }, { h: ui.services[lang], dir: "services", items: services }];
  return (
    <>
      <section className="hero"><PageBg src="/img/work/dbnt-studio.jpg" /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      {groups.map((g) => (
        <section className="wrap split" key={g.dir}>
          <Split text={g.h} />
          <ul className="plist">
            {g.items.map((p) => (
              <li key={p.slug} data-in>
                <h3><Link href={href(lang, `/${g.dir}/${p.slug}`)}>{p.name[lang]}</Link></h3>
                <div>{p.offers.map((o) => <p key={o.price.en}><strong>{o.price[lang]}</strong><span>{o.note[lang]}</span></p>)}</div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="wrap end"><p>{ui.vat[lang]}</p><Link className="btn" href={href(lang, "/contact")}>{tx.ask[lang]}</Link></section>
    </>
  );
}
