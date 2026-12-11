import type { Metadata } from "next";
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
      <section className="page-hero dark">
        <div className="wrap">
          <h1>Clara</h1>
          <p className="lead">
            Our own platform, built next to our client work. Our clients use it to publish news, plan radio
            programmes, put graphics on their livestreams and send newsletters.
          </p>
          <div className="actions">
            <a className="btn btn-light" href={demoMail("Clara")}>Request a demo</a>
            <a className="btn btn-ghost" href={site.claraUrl}>Sign in to Clara</a>
          </div>
        </div>
      </section>
      <section className="sec white">
        <div className="wrap clara-list">
          {claraProducts.map((p) => (
            <article key={p.name} className="clara-row">
              <div>
                <p className="clara-use">{p.use}</p>
                <h2>{p.name}</h2>
              </div>
              <div>
                <p className="lead dark-ink">{p.text}</p>
                <ul className="chips">{p.features.map((f) => <li key={f} className="chip">{f}</li>)}</ul>
                <a className="link" href={demoMail(p.name)}>Request a demo of {p.name}</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
