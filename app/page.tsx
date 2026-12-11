import Image from "next/image";
import Link from "next/link";
import { getNews, isSafeImage, type ClaraItem } from "@/lib/clara";
import { claraProducts, demoMail, services, site } from "@/lib/site";

export const revalidate = 60;

export default async function Home() {
  const work = (await getNews()).filter((n) => isSafeImage(n.image_url)).slice(0, 4) as (ClaraItem & { image_url: string })[];

  return (
    <>
      {/* You scroll through a window in the page into our work, and from one project into the next */}
      <section className="portal" data-progress="pin" data-portal style={{ ["--n" as string]: work.length + 1 }} aria-labelledby="intro-h">
        <div className="portal-stick">
          <div className="scene scene-intro" data-scene>
            <div className="wrap intro">
              <h1 id="intro-h">Websites, Microsoft 365 and networks for businesses that want it to just work.</h1>
              <div className="intro-side">
                <p>We’re Chiel and Yannick. We build it, set it up and keep it running, and we stay on after launch.</p>
                <p className="intro-links">
                  <a href={`mailto:${site.email}`}>Email us</a>
                  <a href="#services">What we do</a>
                </p>
              </div>
            </div>
          </div>
          {work.map((w, i) => (
            <div className={`scene scene-photo${i === 0 ? " first" : ""}`} data-scene key={w.id}>
              <Image src={w.image_url} alt="" fill sizes="100vw" priority={i === 0} />
              <div className="scene-cap wrap">
                <h2>{w.title}</h2>
                <Link href={`/nieuws/${w.slug}`}>Read the story</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="services" id="services" aria-labelledby="services-h">
        <div className="wrap services-grid">
          <div className="services-intro">
            <h2 id="services-h">What we do</h2>
            <p>Four things, done properly. Most clients start with one and add another later, because it helps when one team knows how everything fits together.</p>
          </div>
          <ol className="services-list">
            {services.map((s) => (
              <li key={s.slug} data-reveal="fade">
                <Link href={`/services/${s.slug}`}>
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="clara" data-progress="view" aria-labelledby="clara-h">
        <div className="wrap">
          <h2 id="clara-h">Clara</h2>
          <p className="clara-lead">Next to client work we build our own software. Our clients use Clara to publish news, plan radio programmes, run livestream graphics and send newsletters.</p>
          <div className="clara-cols">
            {claraProducts.map((p) => (
              <div key={p.name} data-reveal="fade">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <a href={demoMail(p.name)}>Request a demo</a>
              </div>
            ))}
          </div>
          <p className="clara-more"><Link href="/clara">More about Clara</Link></p>
        </div>
      </section>

      <section className="about" id="about" data-progress="view" aria-labelledby="about-h">
        <div className="wrap about-grid">
          <figure className="about-photo a1">
            <Image src="/img/team/chiel.jpg" alt="Chiel van Gansewinkel" width={640} height={800} />
            <figcaption>Chiel van Gansewinkel</figcaption>
          </figure>
          <figure className="about-photo a2">
            <Image src="/img/team/yannick.jpg" alt="Yannick Gijbels" width={640} height={800} />
            <figcaption>Yannick Gijbels</figcaption>
          </figure>
          <div className="about-txt">
            <h2 id="about-h">Two people, no call centre.</h2>
            <p>We work with companies, studios and schools. We explain things in plain language and only recommend what you actually need.</p>
            <p>More than 15 projects and over ten years of experience. We’d rather take an extra day than hand over something half-finished.</p>
          </div>
        </div>
      </section>
    </>
  );
}
