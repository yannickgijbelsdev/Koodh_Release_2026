import type { Metadata } from "next";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { terms, termsUpdated } from "@/lib/terms";

const tx = {
  title: { en: "General terms and conditions", nl: "Algemene voorwaarden" },
  seoText: { en: "The general terms and conditions of Koodh for websites, Clara, hosting, support and licences.", nl: "De algemene voorwaarden van Koodh voor websites, Clara, hosting, support en licenties." },
  updated: { en: "Last changed on", nl: "Laatst gewijzigd op" },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/terms", tx.title, tx.seoText); }

export default async function Terms({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
    <section className="hero"><div className="wrap hero-plain"><Split as="h1" now text={tx.title[lang]} /><p className="lead">{tx.updated[lang]} {termsUpdated[lang]}</p></div></section>
    <section className="wrap terms">
      <ol className="terms-list">
        {terms.map((a) => (
          <li key={a.h.en}>
            <h2>{a.h[lang]}</h2>
            <ol>{a.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ol>
          </li>
        ))}
      </ol>
    </section>
    </>
  );
}
