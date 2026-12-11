import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Eyebrow, PageHead, Visual } from "@/components/Blocks";
import JsonLd from "@/components/JsonLd";
import { services, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.seoTitle} | Koodh`, description: s.seoDescription, url: `/services/${s.slug}` },
  };
}

// Extra banner for services that cover two things
const second: Record<string, { kicker: string; title: string; text: string }> = {
  "microsoft-365": {
    kicker: "Signatures",
    title: "Xink e-mail signatures",
    text: "We design the signature in your house style and roll it out through Xink. When a phone number or a banner changes, we update it once and it changes for everyone.",
  },
  "it-support": {
    kicker: "One overview",
    title: "Everything in one place",
    text: "Microsoft, Google, Cloudflare, UniFi, Xink: we keep track of every account, licence and domain, so you have one place to go when something needs changing.",
  },
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const extra = second[s.slug];
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(s.name)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: s.seoTitle, description: s.seoDescription, url: `${site.url}/services/${s.slug}`, provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: s.name, item: `${site.url}/services/${s.slug}` },
              ],
            },
          ],
        }}
      />
      <PageHead crumbs={[{ href: "/", label: "Home" }, { href: "/#services", label: "Services" }]} title={s.name} lead={s.summary} seed={s.slug.length * 7}>
        <div className="actions" data-reveal="scale">
          <a className="btn white" href={mail}>Let’s talk <Arrow /></a>
          <a className="btn glass" href="#included">What’s included</a>
        </div>
      </PageHead>

      <section aria-label={`${s.name} in practice`}>
        <div className="svstack">
          <article className="sv" style={{ ["--i" as string]: 0 }}>
            <div className="sv-t intro">
              <span className="k">{s.kicker}</span>
              <h2>{s.what}</h2>
              {s.intro.map((p) => <p key={p}>{p}</p>)}
              <p className="chipline"><span>We work with</span>{s.tools.map((t) => <span key={t}>{t}</span>)}</p>
            </div>
            <Visual name={s.visuals[0]} />
          </article>
          {extra && s.visuals[1] && (
            <article className="sv" style={{ ["--i" as string]: 1 }}>
              <div className="sv-t intro">
                <span className="k">{extra.kicker}</span>
                <h2>{extra.title}</h2>
                <p>{extra.text}</p>
                <div className="sv-actions"><a className="btn white" href={mail}>Ask about it <Arrow /></a></div>
              </div>
              <Visual name={s.visuals[1]} />
            </article>
          )}
        </div>
      </section>

      <section id="included" style={{ paddingTop: 0 }} aria-labelledby="incl-h">
        <div className="wrap">
          <div className="head">
            <div data-reveal="clip"><Eyebrow>What’s included</Eyebrow><h2 id="incl-h">Everything you get <em>with {s.name}.</em></h2></div>
            <p className="lead" data-reveal="right">You choose what you need. We set it up, explain what changed and keep looking after it.</p>
          </div>
          <div className="incl-grid" data-stagger="tilt">
            {s.includes.map((x) => (
              <div className="icard" key={x.title}>
                <span className="dot" aria-hidden="true" />
                <div><h3>{x.title}</h3><p>{x.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }} aria-labelledby="rel-h">
        <div className="wrap">
          <div className="head">
            <div data-reveal="left"><Eyebrow>Often combined</Eyebrow><h2 id="rel-h">One team for <em>the rest too.</em></h2></div>
          </div>
          <div className="related" data-stagger="scale">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`}>
                <strong>{o.name}</strong>
                <span>{o.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
