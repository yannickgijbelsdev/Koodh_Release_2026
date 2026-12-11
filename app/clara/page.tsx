import type { Metadata } from "next";
import Link from "next/link";
import { claraProducts, demoMail, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clara: news, livestream graphics and newsletters",
  description:
    "Clara is Koodh's own platform: publish news and radio schedules, run livestream graphics with Clara Frames and send newsletters with Clara Campaigns.",
  alternates: { canonical: "/clara" },
};

export default function ClaraPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="crumbs"><Link href="/">Home</Link> / Clara</p>
          <h1>Clara</h1>
          <p className="lead">Our own platform, built next to our client work. Radio stations, studios and event organisers use it every day.</p>
          <p className="links"><a href={demoMail("Clara")}>Request a demo</a><a href={site.claraUrl}>Sign in to Clara</a></p>
        </div>
      </section>
      <section className="svc-body" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <ul className="incl">
            {claraProducts.map((p) => (
              <li key={p.name} data-reveal="fade">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p style={{ marginTop: 12 }}><a href={demoMail(p.name)}>Request a demo of {p.name}</a></p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
