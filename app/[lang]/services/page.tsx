import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import OfferList from "@/components/OfferList";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { services } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Set up properly, and looked after from then on.", nl: "Goed ingericht, en daarna goed verzorgd." },
  lead: { en: "Four services, each with a small first step. Most clients begin with one.", nl: "Vier diensten, elk met een kleine eerste stap. De meeste klanten beginnen met één." },
  seoText: { en: "Websites, Microsoft 365, e-mail signatures and Claude for businesses in the Netherlands and Belgium.", nl: "Websites, Microsoft 365, e-mailhandtekeningen en Claude voor bedrijven in Nederland en België." },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/services", ui.services, tx.seoText); }

export default async function Services({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.home} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <section className="wrap split"><h2>{ui.services[lang]}</h2><OfferList items={services} dir="services" lang={lang} /></section>
    </>
  );
}
