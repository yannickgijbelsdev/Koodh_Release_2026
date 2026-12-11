import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: s.seoTitle,
              description: s.seoDescription,
              url: `${site.url}/services/${s.slug}`,
              provider: { "@id": `${site.url}/#org` },
              areaServed: ["Netherlands", "Belgium"],
            },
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
      <section className="page-hero dark">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Services</span>
          </nav>
          <h1>{s.name}</h1>
          <p className="lead">{s.summary}</p>
          <div className="actions">
            <a className="btn btn-light" href={`mailto:${site.email}?subject=${encodeURIComponent(s.name)}`}>
              Email us about {s.name}
            </a>
          </div>
        </div>
      </section>

      <section className="sec white">
        <div className="wrap split">
          <div className="prose">
            {s.intro.map((p) => <p key={p}>{p}</p>)}
            {s.tools.length > 0 && (
              <p className="tools">
                <span>We work with</span>
                {s.tools.map((t) => <span key={t} className="chip">{t}</span>)}
              </p>
            )}
          </div>
          <div>
            <h2 className="h-sm">What’s included</h2>
            <ul className="incl">
              {s.includes.map((i) => (
                <li key={i.title}>
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <h2 className="h-sm">Often combined with</h2>
          <ul className="related">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`}>
                  <strong>{o.name}</strong>
                  <span>{o.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
