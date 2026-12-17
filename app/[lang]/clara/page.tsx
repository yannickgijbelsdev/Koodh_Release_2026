import type { Metadata } from "next";
import OfferList from "@/components/OfferList";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { products, site } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Clara is the software we make ourselves.", nl: "Clara is de software die we zelf maken." },
  lead: { en: "It started as a tool for our own radio work. Now there are three, and you only take the one you need.", nl: "Het begon als hulpmiddel voor ons eigen radiowerk. Nu zijn het er drie, en je neemt alleen wat je nodig hebt." },
  pick: { en: "Pick your Clara", nl: "Kies je Clara" },
  seo: { en: "Clara, software for radio, livestreams and newsletters", nl: "Clara, software voor radio, livestreams en nieuwsbrieven" },
  seoText: { en: "Clara by Koodh: run a radio station's website and rundowns, put graphics on a livestream, or send newsletters.", nl: "Clara van Koodh: beheer de website en draaiboeken van een radiozender, zet graphics op een livestream of verstuur nieuwsbrieven." },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/clara", tx.seo, tx.seoText); }

export default async function Clara({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src="/img/work/grk-studio.jpg" /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <section className="wrap split"><div><h2>{tx.pick[lang]}</h2><p className="aside"><a href={site.claraUrl}>{ui.signIn[lang]}</a></p></div><OfferList items={products} dir="clara" lang={lang} /></section>
    </>
  );
}
