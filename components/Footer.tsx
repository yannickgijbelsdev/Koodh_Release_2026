import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr" id="contact">
      <div className="wrap">
        <div className="ftr-cta">
          <div className="faces" aria-hidden="true">
            <Image src="/img/team/chiel.jpg" alt="" width={72} height={72} loading="eager" />
            <Image src="/img/team/yannick.jpg" alt="" width={72} height={72} loading="eager" />
          </div>
          <h2>Tell us what you need. Chiel or Yannick will reply.</h2>
          <p>A short e-mail about your website, Microsoft 365 or network is enough to get started.</p>
          <a className="ftr-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        <div className="ftr-grid">
          <div>
            <p className="ftr-h">Services</p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ftr-h">Koodh</p>
            <ul>
              <li><Link href="/clara">Clara platforms</Link></li>
              <li><Link href="/nieuws">News</Link></li>
              <li><a href={site.mediaGroupUrl}>Koodh Media Group</a></li>
            </ul>
          </div>
          <div>
            <p className="ftr-h">Contact</p>
            <ul>
              <li><a href={`mailto:${site.email}`}>General enquiries</a></li>
              <li><a href={`mailto:${site.paymentsEmail}`}>Payments</a></li>
              <li><a href={site.claraUrl}>Clara sign-in</a></li>
            </ul>
          </div>
        </div>

        <p className="ftr-legal">
          © {new Date().getFullYear()} Koodh. {site.tagline}. KVK {site.kvk}
        </p>
      </div>
    </footer>
  );
}
