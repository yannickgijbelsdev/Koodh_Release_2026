import Link from "next/link";
import { Arrow, ClaraStack, Eyebrow, NewsStack, ServiceBanner } from "@/components/Blocks";
import HeroStory from "@/components/motion/HeroStory";
import Tunnel from "@/components/motion/Tunnel";
import { getNews } from "@/lib/clara";
import { heroPills } from "@/lib/visuals";
import { clients, services, site } from "@/lib/site";

export const revalidate = 60;

const STORY =
  "Most clients come to us with one question: a new website, a mailbox that won’t sync, Wi-Fi that keeps dropping. Many of them stay, because it helps to have one team that already knows how everything fits together.";

export default async function Home() {
  const news = (await getNews()).slice(0, 4);
  const words = STORY.split(/\s+/);

  return (
    <>
      <HeroStory words={words.length}>
        <header className="hero">
          <Tunnel n={34} seed={11} id="hero" />
          <div className="layer a">
            <div>
              <h1>The right team<br />for your IT solutions</h1>
              <p className="sub">
                We’re Chiel and Yannick. We build websites, set up and look after Microsoft 365 and keep office
                networks running for businesses.
              </p>
              <div dangerouslySetInnerHTML={{ __html: heroPills }} />
              <div className="actions">
                <a className="btn white" href="#contact">Let’s talk <Arrow /></a>
                <a className="btn glass" href="#services">What we do</a>
              </div>
            </div>
          </div>
          <div className="layer b">
            <p className="say">
              {words.map((w, i) => (
                <span key={i} style={{ ["--i" as string]: i }}>{w} </span>
              ))}
            </p>
            <div className="tag">
              <Eyebrow>How we work</Eyebrow>
              <div className="big">We stay on<br />after launch.</div>
            </div>
          </div>
          <div className="hero-foot">
            <span />
            <span className="scrollhint"><i />Scroll</span>
          </div>
        </header>
      </HeroStory>

      <section className="trust" aria-labelledby="trust-h">
        <div className="wrap">
          <div className="trust-in" data-reveal="tilt">
            <div className="trust-t">
              <Eyebrow>Trusted by</Eyebrow>
              <h2 id="trust-h" className="h3">Studios, broadcasters and schools that rely on us</h2>
              <p>From a creative studio to a radio group and a university college: they trust us with their websites, Microsoft 365 and networks.</p>
            </div>
            <div className="trust-l" data-stagger="up">
              {clients.map((c) => (
                <figure key={c.name}>
                  <img src={c.logo} alt={c.name} style={{ height: c.h }} loading="lazy" />
                  <figcaption>{c.name}<small>{c.kind}</small></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-h">
        <div className="wrap">
          <div className="head">
            <div data-reveal="left"><Eyebrow>What we do</Eyebrow><h2 id="services-h">What we can <em>do for you.</em></h2></div>
            <p className="lead" data-reveal="right">
              Four things, done properly. Most clients start with one and add a second later. Scroll through what each one covers.
            </p>
          </div>
        </div>
        <div className="svstack">
          {services.map((s, i) => <ServiceBanner key={s.slug} s={s} i={i} />)}
        </div>
      </section>

      <section id="clara" style={{ paddingTop: 0 }} aria-labelledby="clara-h">
        <div className="wrap head">
          <div data-reveal="clip"><Eyebrow>Our platforms</Eyebrow><h2 id="clara-h">Meet <em>Clara.</em></h2></div>
          <p className="lead" data-reveal="blur">
            Next to client work we build our own software. Clara is a set of three tools for websites, broadcasts and newsletters.{" "}
            <Link className="news-all" href="/clara">More about Clara →</Link>
          </p>
        </div>
        <ClaraStack />
      </section>

      <section id="news" style={{ paddingTop: 0 }} aria-labelledby="news-h">
        <div className="wrap head">
          <div data-reveal="scale"><Eyebrow>News</Eyebrow><h2 id="news-h">Latest <em>news.</em></h2></div>
          <p className="lead" data-reveal="up">
            Projects, launches and updates from the studio, published through Clara. <Link className="news-all" href="/nieuws">All news →</Link>
          </p>
        </div>
        <NewsStack items={news} />
      </section>

      <section className="about" id="about" aria-labelledby="about-h">
        <div className="wrap">
          <div className="head">
            <div data-reveal="left"><Eyebrow>About Koodh</Eyebrow><h2 id="about-h">We make technology <em>simple.</em></h2></div>
            <p className="lead" data-reveal="right">
              Koodh is Chiel van Gansewinkel and Yannick Gijbels. We work with companies, studios and schools, explain things in plain language and only recommend what you actually need.
            </p>
          </div>
          <div className="stats" data-stagger="scale">
            <div><strong data-count="15" data-suffix="+">15+</strong><span>Projects delivered</span></div>
            <div><strong data-count="10" data-suffix="+">10+</strong><span>Years of experience</span></div>
            <div><strong data-count="1" data-suffix="M+">1M+</strong><span>Lines of code</span></div>
          </div>
          <div className="vals" data-stagger="up">
            <div><h3 className="h4">Done properly</h3><span>We’d rather take an extra day than hand over something half-finished.</span></div>
            <div><h3 className="h4">Here to stay</h3><span>We stay involved after launch, not just until the project is delivered.</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
