import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr" id="contact">
      <div className="wrap">
        <div className="ftr-faces" data-reveal="fade">
          <Image src="/img/team/chiel.jpg" alt="Chiel van Gansewinkel" width={120} height={120} />
          <Image src="/img/team/yannick.jpg" alt="Yannick Gijbels" width={120} height={120} />
        </div>
        <h2 className="ftr-title" data-reveal="fade">Tell us what you need.</h2>
        <a className="ftr-mail" href={`mailto:${site.email}`}>{site.email}</a>
        <p className="ftr-note">You’ll get an answer from Chiel or Yannick.</p>

        <div className="ftr-cols">
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          <ul>
            <li><Link href="/nieuws">Work and news</Link></li>
            <li><Link href="/clara">Clara</Link></li>
            <li><a href={site.mediaGroupUrl}>Koodh Media Group</a></li>
          </ul>
          <ul>
            <li><a href={`mailto:${site.paymentsEmail}`}>{site.paymentsEmail}</a></li>
            <li><a href={site.claraUrl}>Sign in to Clara</a></li>
            <li>KVK {site.kvk}</li>
          </ul>
        </div>
        <p className="ftr-legal">© {new Date().getFullYear()} Koodh</p>
      </div>
    </footer>
  );
}
