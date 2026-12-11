import type { Metadata } from "next";
import ClaraShowcase from "@/components/ClaraShowcase";
import { demoMail, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clara: news, livestream graphics and newsletters",
  description:
    "Clara is Koodh's own platform: publish news and radio schedules, run livestream graphics with Clara Frames and send newsletters with Clara Campaigns.",
  alternates: { canonical: "/clara" },
};

export default function ClaraPage() {
  return (
    <>
      <div style={{ height: 90 }} />
      <ClaraShowcase heading="Clara, our own platform" level="h1" link={false} />
      <section className="clara-cta">
        <div className="wrap">
          <h2 data-reveal="mask">Want to see it with your own content?</h2>
          <div className="actions">
            <a className="pill pill-ink" href={demoMail("Clara")}>Request a demo</a>
            <a className="pill pill-line" href={site.claraUrl}>Sign in to Clara</a>
          </div>
        </div>
      </section>
    </>
  );
}
