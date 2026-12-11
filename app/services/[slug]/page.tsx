import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Diagram from "@/components/Diagram";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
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

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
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
      <section className="phero">
        <div className="wrap phero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/#services">Services</Link></nav>
            <h1><Words text={s.name} /></h1>
            <p className="lead">{s.summary}</p>
            <div className="actions">
              <a className="pill pill-ink" href={mail}>Email us about this</a>
              <a className="pill pill-line" href="#included">What’s included</a>
            </div>
          </div>
          <div className="svc-art"><Diagram kind={s.diagram} /></div>
        </div>
      </section>

      <section className="incl" id="included" aria-labelledby="incl-h">
        <div className="wrap incl-grid">
          <div>
            <h2 id="incl-h" data-reveal="mask">{s.what}</h2>
            {s.intro.map((p) => <p key={p} className="lead" style={{ marginTop: 20, color: "var(--ink-2)" }}>{p}</p>)}
            <p className="tools">{s.tools.map((t) => <span key={t}>{t}</span>)}</p>
          </div>
          <ul className="incl-list">
            {s.includes.map((x) => (
              <li key={x.title} data-reveal="rise">
                <span className="chk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <div><h3>{x.title}</h3><p>{x.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rel" aria-labelledby="rel-h">
        <div className="wrap">
          <h2 id="rel-h" data-reveal="mask">Often combined with</h2>
          <ul className="rel-list">
            {others.map((o) => (
              <li key={o.slug} data-reveal="rise">
                <Link href={`/services/${o.slug}`}><small>{o.number}</small><strong>{o.name}</strong><span>{o.short}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
