import { photos } from "@/lib/photos";
import Link from "next/link";
import ClaraLogo, { claraWord } from "./ClaraLogo";
import JsonLd from "./JsonLd";
import FramesDemo from "./FramesDemo";
import SignatureDemo from "./SignatureDemo";
import PageBg from "./PageBg";
import PriceCalc from "./PriceCalc";
import { PriceCards, PriceExtras } from "./Prices";
import Split from "./Split";
import StationDemo from "./StationDemo";
import { href, type Lang } from "@/lib/i18n";
import { site, type Page } from "@/lib/site";
import { ui } from "@/lib/ui";

const bg: Record<string, string> = { content: photos.code, radio: photos.radio, frames: photos.live, campaigns: photos.desk, websites: photos.code, "microsoft-365": photos.desk, "email-signatures": photos.desk, claude: photos.home };

const tx = {
  price: { en: "What it costs", nl: "Wat het kost" },
  gets: { en: "What you get", nl: "Wat je krijgt" },
  check: { en: "What we check", nl: "Wat we controleren" },
  ask: { en: "What you can ask it", nl: "Wat je kunt vragen" },
  how: { en: "How the day goes", nl: "Zo verloopt het" },
};

/** One product or service: promise, demo, what you get, price, one button. */
export default function OfferPage({ p, dir, lang }: { p: Page; dir: "clara" | "services"; lang: Lang }) {
  const contact = href(lang, `/contact?topic=${p.topic}`);
  const gets = p.slug === "microsoft-365" ? tx.check : p.slug === "claude" ? tx.ask : tx.gets;
  const intro = (<>{dir === "clara" && <ClaraLogo product={claraWord(p.slug)} className="hero-logo" />}<Split as="h1" now text={p.title[lang]} /><p className="lead">{p.lead[lang]}</p></>);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: p.name[lang], description: p.seoText[lang], url: site.url + href(lang, `/${dir}/${p.slug}`), provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] }} />
      <section className="hero">
        {p.demo === "station" ? <StationDemo lang={lang}>{intro}</StationDemo> : <><PageBg src={bg[p.slug]} /><div className="wrap hero-plain">{intro}<Link className="btn" href={contact}>{p.cta[lang]}</Link></div></>}
      </section>
      {p.demo === "frames" && <FramesDemo lang={lang} />}
      {p.demo === "signature" && <SignatureDemo lang={lang} />}
      <section className="wrap split">
        <Split text={gets[lang]} />
        <dl className="points">{p.points.map((x) => <div key={x.title.en} data-in><dt>{x.title[lang]}</dt><dd>{x.text[lang]}</dd></div>)}</dl>
      </section>
      {p.steps && <section className="wrap split"><Split text={tx.how[lang]} /><ol className="steps">{p.steps.map((s) => <li key={s.en} data-in>{s[lang]}</li>)}</ol></section>}
      <section className="cost">
        <div className="wrap">
          <Split text={tx.price[lang]} />
          <PriceCards offers={p.offers} lang={lang} />
          {p.extras && <PriceExtras offers={p.extras} lang={lang} title={p.extrasTitle} />}
          <div className="cost-end">
            <Link className="btn" href={contact}>{p.cta[lang]}</Link>
            {p.slug === "websites" && <a className="btn btn-calc" href="#bereken">{lang === "nl" ? "Weet je niet waar te beginnen? Bereken je prijs" : "Not sure where to start? Work out your price"}</a>}
          </div>
        </div>
      </section>
      {p.slug === "websites" && <PriceCalc lang={lang} />}
    </>
  );
}
