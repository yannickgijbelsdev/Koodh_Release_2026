import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Racks3D from "@/components/Racks3D";
import Icon from "@/components/Icon";
import Split from "@/components/Split";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";
import { prices } from "@/lib/prices";
import { cases, products, services, site } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  kicker: { en: "Websites and our own software, Clara, for radio stations, live events and businesses.", nl: "Websites en eigen software, Clara, voor radiozenders, live-evenementen en bedrijven." },
  h: { en: "Software that works the way you do", nl: "Software die werkt zoals jij werkt" },
  cta: { en: "Discover Clara", nl: "Ontdek Clara" },
  t1: { en: "Own servers in the Netherlands and Belgium", nl: "Eigen servers in Nederland en België" },
  t2: { en: "Made by two people, no helpdesk", nl: "Gemaakt door twee mensen, geen helpdesk" },
  forget: { en: "Forget five separate programs", nl: "Vergeet vijf losse programma’s" },
  forgetP: { en: "Clara brings your news, schedule, livestream graphics and newsletters together. You learn one tool, and we look after it.", nl: "Clara brengt je nieuws, programmering, livestreamgraphics en nieuwsbrieven samen. Je leert één programma, en wij zorgen ervoor." },
  from: { en: "From", nl: "Vanaf" },
  servH: { en: "The rest of your workday", nl: "De rest van je werkdag" },
  srvH: { en: "Every site we make runs on our own servers", nl: "Elke site die we maken draait op onze eigen servers" },
  srvP: { en: "They stand in Veghel, with a reserve in Helchteren. If something breaks, the people who built it fix it.", nl: "Ze staan in Veghel, met een reserve in Helchteren. Gaat er iets mis, dan lossen de mensen die het bouwden het op." },
  srvA: { en: "Websites and hosting", nl: "Websites en hosting" },
  nl: { en: "Netherlands", nl: "Nederland" }, be: { en: "Belgium", nl: "België" },
  main: { en: "Where your site runs", nl: "Hier draait je site" }, reserve: { en: "Reserve copy", nl: "Reservekopie" },
  work: { en: "Sites people use every day", nl: "Sites die mensen elke dag gebruiken" },
  allWork: { en: "All work", nl: "Al ons werk" },
  who: { en: "You’ll talk to Chiel or Yannick", nl: "Je spreekt Chiel of Yannick" },
  whoP: { en: "Whoever builds it also answers your mail, and stays your contact after launch.", nl: "Wie het bouwt, beantwoordt ook je mail en blijft na de lancering je contactpersoon." },
  tell: { en: "Tell us what you need", nl: "Vertel ons wat je nodig hebt" },
  rows: [{ en: "News and weather", nl: "Nieuws en weer" }, { en: "Opening record", nl: "Openingsplaat" }, { en: "Interview", nl: "Interview" }, { en: "Ad break", nl: "Reclameblok" }],
  guest: { en: "Your guest", nl: "Jouw gast" }, role: { en: "Live from your event", nl: "Live vanaf je evenement" },
  mailH: { en: "This week on air", nl: "Deze week op antenne" }, mailP: { en: "The fair returns to the market square", nl: "De kermis staat weer op de markt" },
  to: { en: "To 1,240 listeners", nl: "Naar 1.240 luisteraars" },
};
const icons: Record<string, string> = { websites: "globe", "microsoft-365": "cloud", "email-signatures": "sign", claude: "spark" };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  return meta(await getLang(params), "/", null, site.description);
}

export default async function Home({ params }: LangProps) {
  const lang = await getLang(params);
  const [radio, frames, campaigns] = products;
  return (
    <>
      <section className="frame hero-home">
        <Image src="/img/work/grk-studio.jpg" alt="" fill priority sizes="100vw" className="bg" />
        <div className="hero-copy">
          <p className="kicker"><Icon name="spark" />{tx.kicker[lang]}</p>
          <Split as="h1" now text={tx.h[lang]} />
          <Link className="btn btn-light" href={href(lang, "/clara")}>{tx.cta[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
          <ul className="trust"><li>{tx.t1[lang]}</li><li>{tx.t2[lang]}</li></ul>
        </div>
      </section>

      <section className="wrap intro">
        <Split text={tx.forget[lang]} />
        <p className="lead">{tx.forgetP[lang]}</p>
        <ul className="tiles">
          <li data-in><Link href={href(lang, "/clara/radio")}>
            <div className="tile t-blue"><Image src="/img/work/grk-studio.jpg" alt="" fill sizes="400px" className="blur" />
              <div className="w-card w-list">{tx.rows.map((r, n) => <p key={n} className={n === 2 ? "on" : undefined}><span className="w-ic"><Icon name={["globe", "spark", "chat", "cloud"][n]} /></span>{r[lang]}<b>16:{["00", "04", "11", "20"][n]}</b></p>)}</div>
            </div>
            <h3>{radio.name[lang]}</h3><p>{radio.lead[lang]}</p><span className="from">{tx.from[lang]} €&nbsp;{prices.radioMonth}</span>
          </Link></li>
          <li data-in><Link href={href(lang, "/clara/frames")}>
            <div className="tile t-warm"><Image src="/img/work/studio-wonderland.jpg" alt="" fill sizes="400px" className="blur" />
              <div className="w-third"><strong>{tx.guest[lang]}</strong><span>{tx.role[lang]}</span></div>
            </div>
            <h3>{frames.name[lang]}</h3><p>{frames.lead[lang]}</p><span className="from">€&nbsp;{prices.framesEvent} {lang === "nl" ? "per evenement" : "per event"}</span>
          </Link></li>
          <li data-in><Link href={href(lang, "/clara/campaigns")}>
            <div className="tile t-sky"><Image src="/img/work/sinterklaas-genk.jpg" alt="" fill sizes="400px" className="blur" />
              <div className="w-card w-mail"><p className="w-to">{tx.to[lang]}</p><strong>{tx.mailH[lang]}</strong><span>{tx.mailP[lang]}</span><i /><i /></div>
            </div>
            <h3>{campaigns.name[lang]}</h3><p>{campaigns.lead[lang]}</p><span className="from">{campaigns.offers[0].price[lang]}</span>
          </Link></li>
        </ul>
        <p className="small">{ui.example[lang]}</p>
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
              <span className="from">{s.offers[0].price[lang]}<Icon name="arrow" /></span>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap servers">
        <div><Split text={tx.srvH[lang]} /><p className="lead">{tx.srvP[lang]}</p><Link className="btn" href={href(lang, "/services/websites")}>{tx.srvA[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link></div>
        <div className="servers-3d"><Racks3D />
          <p className="pin p1"><strong>Veghel</strong> {tx.nl[lang]}<span>{tx.main[lang]}</span></p>
          <p className="pin p2"><strong>Helchteren</strong> {tx.be[lang]}<span>{tx.reserve[lang]}</span></p>
        </div>
      </section>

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

      <section className="wrap people">
        <div className="faces"><Image src="/img/team/chiel.jpg" alt="Chiel van Gansewinkel" width={800} height={800} sizes="200px" /><Image src="/img/team/yannick.jpg" alt="Yannick Gijbels" width={400} height={400} sizes="200px" /></div>
        <Split text={tx.who[lang]} />
        <p className="lead">{tx.whoP[lang]}</p>
      </section>

      <section className="wrap contact-card" id="contact">
        <div><Split text={tx.tell[lang]} /><p className="aside"><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
        <ContactForm lang={lang} />
      </section>
    </>
  );
}
