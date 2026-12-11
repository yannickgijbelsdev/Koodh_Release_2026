import Image from "next/image";
import Link from "next/link";
import Tunnel from "./motion/Tunnel";
import { arrow, beak, pattern } from "@/lib/visuals";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="foot" id="contact">
        <Tunnel n={22} seed={29} speed={90} />
        <div className="wrap center">
          <span className="eyebrow" dangerouslySetInnerHTML={{ __html: `${beak} Contact` }} />
          <h2 data-reveal="blur">Drop us<br />an email.</h2>
          <div className="who" data-reveal="up">
            <span className="av">
              <Image src="/img/team/chiel.jpg" alt="Chiel" width={76} height={76} />
              <Image src="/img/team/yannick.jpg" alt="Yannick" width={76} height={76} />
            </span>
            You’ll hear back from Chiel or Yannick
          </div>
          <div className="actions" data-reveal="scale">
            <a className="btn white" href={`mailto:${site.email}`}>
              {site.email} <span className="go" dangerouslySetInnerHTML={{ __html: arrow }} />
            </a>
          </div>
        </div>
        <div dangerouslySetInnerHTML={{ __html: pattern }} />
        <div className="linkbar">
          <a href={`mailto:${site.email}`}><span>General enquiries</span><span aria-hidden="true">↗</span></a>
          <a href={`mailto:${site.paymentsEmail}`}><span>Payments</span><span aria-hidden="true">↗</span></a>
          <a href={site.claraUrl}><span>Clara</span><span aria-hidden="true">↗</span></a>
          <span><span>KVK {site.kvk}</span></span>
        </div>
      </footer>
      <nav className="sitemap" aria-label="Footer">
        {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}
        <Link href="/clara">Clara</Link>
        <Link href="/nieuws">News</Link>
        <a href={site.mediaGroupUrl}>Koodh Media Group</a>
      </nav>
    </>
  );
}
