import Image from "next/image";
import Link from "next/link";
import WeightText from "./motion/WeightText";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr" id="contact" data-progress="enter">
      <div className="wrap ftr-top">
        <div className="ftr-who" data-reveal="rise">
          <span className="faces">
            <Image src="/img/team/chiel.jpg" alt="" width={88} height={88} />
            <Image src="/img/team/yannick.jpg" alt="" width={88} height={88} />
          </span>
          <p>You’ll hear back from Chiel or Yannick, not from a ticket system.</p>
        </div>
        <h2 className="ftr-title" data-reveal="mask">What isn’t working yet?</h2>
        <div className="ftr-mailzone">
          <WeightText text={site.email} href={`mailto:${site.email}`} className="ftr-mail" />
        </div>
      </div>
      <div className="wrap ftr-grid">
        <div>
          <p className="ftr-h">Services</p>
          <ul>{services.map((s) => <li key={s.slug}><Link className="ul" href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <p className="ftr-h">Koodh</p>
          <ul>
            <li><Link className="ul" href="/clara">Clara platforms</Link></li>
            <li><Link className="ul" href="/nieuws">News</Link></li>
            <li><a className="ul" href={site.mediaGroupUrl}>Koodh Media Group</a></li>
          </ul>
        </div>
        <div>
          <p className="ftr-h">Contact</p>
          <ul>
            <li><a className="ul" href={`mailto:${site.email}`}>General enquiries</a></li>
            <li><a className="ul" href={`mailto:${site.paymentsEmail}`}>Payments</a></li>
            <li><a className="ul" href={site.claraUrl}>Sign in to Clara</a></li>
          </ul>
        </div>
      </div>
      <div className="ftr-mark" aria-hidden="true">koodh</div>
      <p className="wrap ftr-legal">© {new Date().getFullYear()} Koodh · {site.tagline} · KVK {site.kvk}</p>
    </footer>
  );
}
