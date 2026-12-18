import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ClaraRange from "@/components/ClaraRange";
import ContactForm from "@/components/ContactForm";
import Stack from "@/components/Stack";
import Racks3D from "@/components/Racks3D";
import Icon from "@/components/Icon";
import Split from "@/components/Split";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";
import { cases, products, services, site, startsAt } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  kicker: { en: "Websites, web apps and our own software, for businesses and private clients.", nl: "Websites, web apps en eigen software, voor bedrijven en particulieren." },
  h: { en: "Web apps built for your business, or just for you", nl: "Web apps op maat van je bedrijf, of gewoon voor jou" },
  cta: { en: "Discover Clara", nl: "Ontdek Clara" },
  forget: { en: "One Clara for your website, your broadcast and your newsletters", nl: "Eén Clara voor je website, je uitzending en je nieuwsbrieven" },
  forgetP: { en: "Manage your website with Clara. Radio stations and broadcasters plan their shows and rundowns in it, and you send newsletters and campaigns from the same place. You take only the Claras you need.", nl: "Met Clara beheer je je website. Radiozenders en broadcasters plannen er hun programma’s en draaiboeken in, en je verstuurt er nieuwsbrieven en campagnes mee. Je neemt alleen de Clara’s die je nodig hebt." },
  range: { en: "The Claras", nl: "De verschillende Clara’s" },
  servH: { en: "The rest of your workday", nl: "De rest van je werkdag" },
  srvH: { en: "Every site we make runs on our own servers", nl: "Elke site die we maken draait op onze eigen servers" },
  srvP: { en: "They stand in the Netherlands, with a reserve copy in Belgium. Part of the data we also store with Hetzner in Germany, so your site and files load fast anywhere in the world. If something breaks, we fix it.", nl: "Ze staan in Nederland, met een reservekopie in België. Een deel van de data bewaren we ook bij Hetzner in Duitsland, zodat je site en je bestanden overal ter wereld snel laden. Gaat er iets mis, dan lossen wij het op." },
  srvA: { en: "Websites and hosting", nl: "Websites en hosting" },
  nl: { en: "Netherlands", nl: "Nederland" }, be: { en: "Belgium", nl: "België" }, de: { en: "Germany · Hetzner", nl: "Duitsland · Hetzner" }, fast: { en: "Fast worldwide", nl: "Snel wereldwijd" },
  main: { en: "Where your site runs", nl: "Hier draait je site" }, reserve: { en: "Reserve copy", nl: "Reservekopie" },
  work: { en: "Sites people use every day", nl: "Sites die mensen elke dag gebruiken" },
  allWork: { en: "All work", nl: "Al ons werk" },
  tell: { en: "Tell us what you need", nl: "Vertel ons wat je nodig hebt" },
  pages: [{ en: "Home page", nl: "Homepagina" }, { en: "News: new opening hours", nl: "Nieuws: nieuwe openingsuren" }, { en: "About us", nl: "Over ons" }, { en: "Job opening", nl: "Vacature" }],
  states: [{ en: "Live", nl: "Live" }, { en: "Live", nl: "Live" }, { en: "Draft", nl: "Concept" }, { en: "Monday", nl: "Maandag" }],
  guest: { en: "Your guest", nl: "Jouw gast" }, role: { en: "Live from your event", nl: "Live vanaf je evenement" },
  mailH: { en: "News from this month", nl: "Nieuws van deze maand" }, mailP: { en: "Our new shop opens on Saturday", nl: "Onze nieuwe winkel opent zaterdag" },
  to: { en: "To 1,240 subscribers", nl: "Naar 1.240 abonnees" },
};
const icons: Record<string, string> = { websites: "globe", "microsoft-365": "cloud", "email-signatures": "sign", claude: "spark" };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  return meta(await getLang(params), "/", null, site.description);
}

export default async function Home({ params }: LangProps) {
  const lang = await getLang(params);
  const pick = (slug: string) => products.find((x) => x.slug === slug)!;
  const [content, frames, campaigns] = [pick("content"), pick("frames"), pick("campaigns")];
  return (
    <>
      <section className="frame hero-home">
        <Image src="/img/work/grk-studio.jpg" alt="" fill priority sizes="100vw" className="bg" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">{tx.kicker[lang]}</p>
          <Split as="h1" now text={tx.h[lang]} />
          <Link className="btn btn-light" href={href(lang, "/clara")}>{tx.cta[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
        </div>
      </section>

      <section className="wrap intro">
        <Split text={tx.forget[lang]} />
        <p className="lead">{tx.forgetP[lang]}</p>
        <ul className="tiles">
          <li data-in><Link href={href(lang, "/clara/content")}>
            <div className="tile t-blue"><Image src="/img/work/dbnt-studio.jpg" alt="" fill sizes="400px" className="blur" />
              <div className="w-card w-list">{tx.pages.map((r, n) => <p key={n} className={n === 1 ? "on" : undefined}><span className="w-ic"><Icon name={["globe", "spark", "chat", "cloud"][n]} /></span>{r[lang]}<b>{tx.states[n][lang]}</b></p>)}</div>
            </div>
            <h3>{content.name[lang]}</h3><p>{content.lead[lang]}</p><span className="from">{startsAt(content, lang)}</span>
          </Link></li>
          <li data-in><Link href={href(lang, "/clara/frames")}>
            <div className="tile t-warm"><Image src="/img/work/studio-wonderland.jpg" alt="" fill sizes="400px" className="blur" />
              <div className="w-third"><strong>{tx.guest[lang]}</strong><span>{tx.role[lang]}</span></div>
            </div>
            <h3>{frames.name[lang]}</h3><p>{frames.lead[lang]}</p><span className="from">{startsAt(frames, lang)}</span>
          </Link></li>
          <li data-in><Link href={href(lang, "/clara/campaigns")}>
            <div className="tile t-sky"><Image src="/img/work/sinterklaas-genk.jpg" alt="" fill sizes="400px" className="blur" />
              <div className="w-card w-mail"><p className="w-to">{tx.to[lang]}</p><strong>{tx.mailH[lang]}</strong><span>{tx.mailP[lang]}</span><i /><i /></div>
            </div>
            <h3>{campaigns.name[lang]}</h3><p>{campaigns.lead[lang]}</p><span className="from">{startsAt(campaigns, lang)}</span>
          </Link></li>
        </ul>
        <p className="small">{ui.example[lang]}</p>
        <h3 className="crange-h">{tx.range[lang]}</h3>
        <ClaraRange lang={lang} />
      </section>


      <section className="frame panel">
        <Image src="/img/work/servers.jpg" alt="" fill sizes="100vw" className="bg" />
        <Split text={tx.servH[lang]} />
        <ul className="glass">
          {services.map((s) => (
            <li key={s.slug}><Link href={href(lang, `/services/${s.slug}`)}>
              <Icon name={icons[s.slug]} />
              <h3>{s.name[lang]}</h3>
              <p>{s.title[lang]}</p>
              <span className="from">{startsAt(s, lang)}<Icon name="arrow" /></span>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap servers">
        <div><Split text={tx.srvH[lang]} /><p className="lead">{tx.srvP[lang]}</p><Link className="btn" href={href(lang, "/services/websites")}>{tx.srvA[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link></div>
        <div className="servers-3d"><Racks3D />
          <p className="pin p1"><strong>{tx.nl[lang]}</strong><span>{tx.main[lang]}</span></p>
          <p className="pin p2"><strong>{tx.be[lang]}</strong><span>{tx.reserve[lang]}</span></p>
          <p className="pin p3"><strong>{tx.de[lang]}</strong><span>{tx.fast[lang]}</span></p>
        </div>
      </section>

      <Stack lang={lang} />

      <section className="wrap work">
        <div className="work-h"><Split text={tx.work[lang]} /><Link href={href(lang, "/work")}>{tx.allWork[lang]}</Link></div>
        <ul className="rail">
          {cases.map((c) => (
            <li key={c.slug} data-in><Link href={href(lang, "/work") + `#${c.slug}`}>
              <div className="rail-img"><Image src={c.image} alt={c.alt[lang]} fill sizes="(max-width: 520px) 100vw, (max-width: 1000px) 50vw, 320px" /></div>
              <h3>{c.name}</h3><p>{c.made[lang]}</p>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap contact-card" id="contact">
        <div><Split text={tx.tell[lang]} /><p className="aside"><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
        <ContactForm lang={lang} />
      </section>
    </>
  );
}
