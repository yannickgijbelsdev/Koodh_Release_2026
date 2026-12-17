import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Hour from "@/components/Hour";
import ServiceStack from "@/components/ServiceStack";
import Situations from "@/components/Situations";
import Split from "@/components/Split";
import StationDemo from "@/components/StationDemo";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";
import { prices } from "@/lib/prices";
import { cases, services, site } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  sub: { en: "Koodh makes websites and its own software, Clara. We’re two people who also work with it ourselves, on the radio and behind the scenes at events.", nl: "Koodh maakt websites en eigen software, Clara. We zijn met z’n tweeën en werken er zelf ook mee, op de radio en achter de schermen bij evenementen." },
  made: { en: "Made by us", nl: "Door ons gemaakt" },
  situ: { en: "What are you working on?", nl: "Waar ben je mee bezig?" },
  grk: { en: "GRK publishes with Clara.", nl: "GRK publiceert met Clara." },
  serv: { en: "The rest of your workday", nl: "De rest van je werkdag" },
  servP: { en: "Mail, files and a website that keep working. You know what it costs before we start.", nl: "Mail, bestanden en een website die blijven werken. Je weet wat het kost voordat we beginnen." },
  who: { en: "You’ll talk to Chiel or Yannick", nl: "Je spreekt Chiel of Yannick" },
  whoP: { en: "There is no helpdesk in between. Whoever builds it also answers your mail, and stays your contact after launch.", nl: "Er zit geen helpdesk tussen. Wie het bouwt, beantwoordt ook je mail en blijft na de lancering je contactpersoon." },
  tell: { en: "Tell us what you need", nl: "Vertel ons wat je nodig hebt" },
};
const situations = [
  { to: "/clara/radio", img: "/img/work/grk-studio.jpg", h: { en: "I run a radio station", nl: "Ik heb een radiozender" }, p: { en: `Website, schedule and rundowns in Clara, from €${prices.radioMonth} per month.`, nl: `Website, programmering en draaiboeken in Clara, vanaf € ${prices.radioMonth} per maand.` } },
  { to: "/clara/frames", img: "/img/work/studio-wonderland.jpg", h: { en: "I stream an event", nl: "Ik stream een evenement" }, p: { en: `Names and a ticker in your livestream with Clara Frames, €${prices.framesEvent} per event.`, nl: `Namen en een ticker in je livestream met Clara Frames, € ${prices.framesEvent} per evenement.` } },
  { to: "/services", img: "/img/work/dbnt-studio.jpg", h: { en: "I need a website or Microsoft 365", nl: "Ik zoek een website of Microsoft 365" }, p: { en: "Built or set up for you, and looked after from then on.", nl: "Voor je gebouwd of ingericht, en daarna goed verzorgd." } },
];

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  return meta(await getLang(params), "/", null, site.description);
}

export default async function Home({ params }: LangProps) {
  const lang = await getLang(params);
  const grk = cases[0];
  return (
    <>
      <section className="hero hero-home" data-p="out">
        <StationDemo lang={lang}><Split as="h1" now text={`${site.tagline[lang]}.`} /><p className="lead">{tx.sub[lang]}</p></StationDemo>
      </section>
      <section className="names" data-p="view" aria-label={tx.made[lang]}>
        <ul>{cases.map((c) => (
          <li key={c.slug}><Link href={href(lang, "/work") + `#${c.slug}`}><span className="names-img"><Image src={c.image} alt="" fill sizes="260px" /></span><strong>{c.name}</strong><span className="names-what">{c.made[lang]}</span></Link></li>
        ))}</ul>
      </section>
      <Hour lang={lang} />
      <section className="situ wrap">
        <Split text={tx.situ[lang]} />
        <Situations rows={situations.map((s) => ({ href: href(lang, s.to), h: s.h[lang], p: s.p[lang], img: s.img }))} />
      </section>
      <section className="story" data-p="pin">
        <div className="story-stick">
          <div className="story-img"><Image src={grk.image} alt={grk.alt[lang]} fill sizes="100vw" /></div>
          <div className="wrap story-txt">
            <h2>{tx.grk[lang]}</h2>
            <p>{grk.text[lang]}</p>
            <p className="links"><Link href={href(lang, `/nieuws/${grk.article}`)}>{ui.readStory[lang]}</Link><a href={grk.url}>{ui.visit[lang]}</a></p>
          </div>
        </div>
      </section>
      <section className="wrap serv">
        <div className="serv-h"><Split text={tx.serv[lang]} /><p className="aside">{tx.servP[lang]}</p></div>
        <ServiceStack items={services} lang={lang} />
      </section>
      <section className="people" data-p="view">
        <div className="wrap people-in" data-tilt>
          <div className="faces">
            <figure><Image src="/img/team/chiel.jpg" alt="" width={800} height={800} sizes="300px" /><figcaption>Chiel van Gansewinkel</figcaption></figure>
            <figure><Image src="/img/team/yannick.jpg" alt="" width={400} height={400} sizes="300px" /><figcaption>Yannick Gijbels</figcaption></figure>
          </div>
          <div><Split text={tx.who[lang]} /><p className="lead">{tx.whoP[lang]}</p></div>
        </div>
      </section>
      <section className="wrap split" id="contact">
        <div><Split text={tx.tell[lang]} /><p className="aside"><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
        <ContactForm lang={lang} />
      </section>
    </>
  );
}
