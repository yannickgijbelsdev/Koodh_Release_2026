import Image from "next/image";
import Link from "next/link";
import ClaraShowcase from "@/components/ClaraShowcase";
import Diagram from "@/components/Diagram";
import NewsCard from "@/components/NewsCard";
import Odometer from "@/components/Odometer";
import NodeField from "@/components/motion/NodeField";
import { getNews } from "@/lib/clara";
import { brands, clients, services, site } from "@/lib/site";

export const revalidate = 60;

const steps = [
  { t: "You send a short e-mail", d: "A new website, a mailbox that won’t sync, Wi-Fi that keeps dropping. A few lines are enough." },
  { t: "We look and advise", d: "Remotely or on site. You hear in plain language what you need, and what you don’t." },
  { t: "We build and set it up", d: "We do the work and explain what changed, so nothing is a mystery afterwards." },
  { t: "We stay on", d: "Updates, monitoring and a quick answer when something changes. One team that knows your setup." },
];

export default async function Home() {
  const news = (await getNews()).slice(0, 3);

  return (
    <>
      {/* 1. Hero: scattered IT pulls together into the koodh beak while you scroll */}
      <section className="hero" data-progress="pin" aria-labelledby="hero-h">
        <div className="hero-stick">
          <NodeField />
          <div className="wrap hero-copy">
            <h1 id="hero-h">
              <span className="l1">Websites, Microsoft 365</span>
              <span className="l2">and networks.</span>
              <span className="l3">Looked after by one team.</span>
            </h1>
            <p className="hero-sub">
              We’re Chiel and Yannick. Everything your business runs on, built properly and kept running, by two people who know how it all fits together.
            </p>
            <div className="hero-cta">
              <a className="pill pill-ink" href={`mailto:${site.email}`}>Email us</a>
              <a className="pill pill-line" href="#services">See what we do</a>
            </div>
          </div>
          <p className="hero-end" aria-hidden="true">Everything connected.<br /><b>That’s koodh.</b></p>
          <span className="hero-cue" aria-hidden="true">Scroll</span>
        </div>
      </section>

      {/* 2. Two marquees moving in opposite directions */}
      <section className="strip" aria-label="Clients and platforms">
        <div className="marquee" style={{ ["--dur" as string]: "38s" }}>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div className="marquee-set" key={k} aria-hidden={k === 1}>
                {clients.map((c) => (
                  <span className="mq-item" key={c.name}><img src={c.logo} alt={k ? "" : c.name} style={{ height: c.h * 0.8 }} /><small>{c.kind}</small></span>
                ))}
                <span className="mq-text">Trusted by studios, broadcasters and schools</span>
              </div>
            ))}
          </div>
        </div>
        <div className="marquee rev" style={{ ["--dur" as string]: "30s" }}>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div className="marquee-set" key={k} aria-hidden={k === 1}>
                <span className="mq-text">We work with</span>
                {brands.map((b) => (
                  <span className="mq-brand" key={b.name}><img src={b.src} alt="" />{b.name}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services on a horizontal track; each diagram draws itself */}
      <section className="track" id="services" data-progress="pin" data-steps={services.length} data-align="center" data-flat="860" aria-labelledby="services-h">
        <div className="track-stick">
          <div className="wrap track-head">
            <h2 id="services-h">What we do</h2>
            <div className="track-meter" aria-hidden="true">
              <span className="track-count">
                {services.map((s, i) => <b key={s.slug} data-n={i}>{s.number}</b>)}
              </span>
              <span>/ 0{services.length}</span>
              <i className="track-bar" />
            </div>
          </div>
          <div className="track-rail">
            {services.map((s) => (
              <article className="panel" key={s.slug} data-step data-reveal="panel">
                <div className="panel-art"><Diagram kind={s.diagram} /></div>
                <div className="panel-txt">
                  <p className="panel-k">{s.number} · {s.kicker}</p>
                  <h3>{s.name}</h3>
                  <p className="panel-what">{s.summary}</p>
                  <ul>{s.includes.slice(0, 4).map((x) => <li key={x.title}>{x.title}</li>)}</ul>
                  <Link className="pill pill-ink" href={`/services/${s.slug}`} aria-label={`More about ${s.name}`}>Learn more</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How we work: a line draws itself through the steps */}
      <section className="process" data-progress="view" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h" data-reveal="mask">How we work</h2>
          <div className="process-body">
            <svg className="process-line" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
              <path d="M50 0 C 90 120, 10 250, 50 370 S 90 620, 50 740 S 10 900, 50 1000" pathLength={1} />
            </svg>
            <ol className="process-steps">
              {steps.map((s, i) => (
                <li key={s.t} data-reveal={i % 2 ? "from-right" : "from-left"}>
                  <span className="step-n">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Clara: the screen changes as you scroll through the products */}
      <ClaraShowcase />

      {/* 6. News: the cards fan out from a deck */}
      {news.length > 0 && (
        <section className="news" aria-labelledby="news-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="news-h" data-reveal="mask">Recent work and news</h2>
              <Link className="ul" href="/nieuws">All news</Link>
            </div>
            <div className="deck" data-reveal="deck">
              {news.map((n, i) => <NewsCard key={n.id} item={n} i={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* 7. About: portraits with parallax, numbers that roll in */}
      <section className="about" id="about" data-progress="view" aria-labelledby="about-h">
        <div className="wrap about-grid">
          <div className="about-faces" aria-hidden="true">
            <Image className="face f1" src="/img/team/chiel.jpg" alt="" width={420} height={520} />
            <Image className="face f2" src="/img/team/yannick.jpg" alt="" width={420} height={520} />
          </div>
          <div>
            <h2 id="about-h" data-reveal="mask">Two people. No call centre.</h2>
            <p className="about-lead" data-reveal="rise">
              Koodh is Chiel van Gansewinkel and Yannick Gijbels. We work with companies, studios and schools, explain things in plain language and only recommend what you actually need.
            </p>
            <dl className="facts">
              <div><dt>Projects delivered</dt><dd><Odometer value="15" suffix="+" /></dd></div>
              <div><dt>Years of experience</dt><dd><Odometer value="10" suffix="+" /></dd></div>
              <div><dt>Lines of code</dt><dd><Odometer value="1" suffix="M+" /></dd></div>
            </dl>
            <ul className="values" data-stagger="rise">
              <li><b>Done properly.</b> We’d rather take an extra day than hand over something half-finished.</li>
              <li><b>Here to stay.</b> We stay involved after launch, not just until the project is delivered.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
