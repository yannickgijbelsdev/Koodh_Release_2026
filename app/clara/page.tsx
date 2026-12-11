import type { Metadata } from "next";
import { Arrow, ClaraStack, PageHead } from "@/components/Blocks";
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
      <PageHead
        crumbs={[{ href: "/", label: "Home" }, { label: "Our platforms" }]}
        title="Meet Clara."
        lead="Our own platform, built next to our client work. Our clients use it to publish news, plan radio programmes, put graphics on their livestreams and send newsletters."
        seed={23}
      >
        <div className="actions" data-reveal="scale">
          <a className="btn white" href={demoMail("Clara")}>Request a demo <Arrow /></a>
          <a className="btn glass" href={site.claraUrl}>Sign in to Clara</a>
        </div>
      </PageHead>
      <section aria-label="Clara products">
        <ClaraStack headingLevel="h2" />
      </section>
    </>
  );
}
