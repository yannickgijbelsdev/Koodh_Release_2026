import Image from "next/image";
import Link from "next/link";
import NewsCard from "@/components/NewsCard";
import { getNews } from "@/lib/clara";
import { claraProducts, clients, demoMail, services, site } from "@/lib/site";

export const revalidate = 60;

export default async function Home() {
  const news = (await getNews()).slice(0, 3);

  return (
    <>
      <section className="hero dark">
        <div className="wrap hero-in">
          <h1>
            Websites, Microsoft&nbsp;365 and networks.
            <span className="hero-sub"> One team that looks after all of it.</span>
          </h1>
          <div className="hero-side">
            <p className="lead">
              We’re Chiel and Yannick. We build your website, set up your Microsoft 365 and keep the office
              network running. And when it’s live, we stay on.
            </p>
            <div className="actions">
              <a className="btn btn-light" href={`mailto:${site.email}`}>Email us</a>
              <Link className="btn btn-ghost" href="#services">See what we do</Link>
            </div>
          </div>
        </div>
        <div className="wrap trust" aria-label="Clients">
          <p>Trusted by studios, broadcasters and schools</p>
          <ul>
            {clients.map((c) => (
              <li key={c.name}>
                <Image src={c.logo} alt={c.name} width={c.w} height={c.h} title={`${c.name}, ${c.kind}`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="paper sec" id="services" aria-labelledby="services-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="services-h">What we do</h2>
            <p>Four things, done properly. Most clients start with one and add a second later, because it helps when one team knows how everything fits together.</p>
          </div>
          <ol className="index">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="index-row">
                  <span className="index-name">{s.name}</span>
                  <span className="index-short">{s.short}</span>
                  <span className="index-incl">
                    {s.includes.slice(0, 3).map((i) => (
                      <span key={i.title}>{i.title}</span>
                    ))}
                  </span>
                  <span className="index-go" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec white" aria-labelledby="how-h">
        <div className="wrap split">
          <h2 id="how-h">How we work</h2>
          <ol className="steps">
            <li>
              <h3>You send a short e-mail</h3>
              <p>Tell us what’s going on: a new website, a mailbox that won’t sync, Wi-Fi that keeps dropping.</p>
            </li>
            <li>
              <h3>We look and advise</h3>
              <p>We look at your situation, remotely or on site, and tell you in plain language what you need. Nothing more.</p>
            </li>
            <li>
              <h3>We build and set it up</h3>
              <p>We do the work and explain what changed, so you’re never left with something you don’t understand.</p>
            </li>
            <li>
              <h3>We stay on</h3>
              <p>Updates, monitoring and a quick answer when something changes. One team that already knows your setup.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec dark clara" aria-labelledby="clara-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="clara-h">Clara, our own software</h2>
            <p>Next to client work we build our own platform. Clara runs news, radio schedules, livestream graphics and newsletters for our clients.</p>
          </div>
          <div className="clara-grid">
            {claraProducts.map((p) => (
              <article key={p.name} className="clara-card">
                <p className="clara-use">{p.use}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <a className="link-light" href={demoMail(p.name)}>Request a demo of {p.name}</a>
              </article>
            ))}
          </div>
          <Link className="btn btn-ghost" href="/clara">More about Clara</Link>
        </div>
      </section>

      {news.length > 0 && (
        <section className="sec paper" aria-labelledby="news-h">
          <div className="wrap">
            <div className="sec-head row">
              <h2 id="news-h">Recent projects and news</h2>
              <Link className="link" href="/nieuws">All news</Link>
            </div>
            <div className="news-grid">
              {news.map((n) => <NewsCard key={n.id} item={n} />)}
            </div>
          </div>
        </section>
      )}

      <section className="sec white" id="about" aria-labelledby="about-h">
        <div className="wrap split">
          <div>
            <h2 id="about-h">A small team, on purpose</h2>
            <p className="lead dark-ink">
              Koodh is Chiel van Gansewinkel and Yannick Gijbels. We work with companies, studios and schools,
              explain things in plain language and only recommend what you actually need.
            </p>
            <dl className="facts">
              <div><dt>Projects delivered</dt><dd>15+</dd></div>
              <div><dt>Years of experience</dt><dd>10+</dd></div>
              <div><dt>Lines of code written</dt><dd>1M+</dd></div>
            </dl>
          </div>
          <div className="values">
            <div>
              <h3>Done properly</h3>
              <p>We’d rather take an extra day than hand over something half-finished.</p>
            </div>
            <div>
              <h3>Here to stay</h3>
              <p>We stay involved after launch, not just until the project is delivered.</p>
            </div>
            <div>
              <h3>No jargon</h3>
              <p>You get clear advice and you always know what we changed and why.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
