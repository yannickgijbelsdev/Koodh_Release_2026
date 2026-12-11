import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getNews, isSafeImage } from "@/lib/clara";
import { services, site } from "@/lib/site";

export const revalidate = 60;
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
  const photo = (await getNews()).find((n) => n.slug === s.photo);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: s.seoTitle, description: s.seoDescription, url: `${site.url}/services/${s.slug}`, provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: s.name, item: `${site.url}/services/${s.slug}` },
            ] },
          ],
        }}
      />
      <section className="phead">
        <div className="wrap">
          <p className="crumbs"><Link href="/">Home</Link> / <Link href="/#services">Services</Link></p>
          <h1>{s.name}</h1>
          <p className="lead">{s.summary}</p>
          <p className="links">
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(s.name)}`}>Email us about this</a>
            <a href="#included">What’s included</a>
          </p>
        </div>
      </section>

      {photo && isSafeImage(photo.image_url) && (
        <section className="opener" data-progress="view" aria-hidden="true">
          <div className="opener-stick">
            <div className="opener-img"><Image src={photo.image_url} alt="" fill sizes="100vw" priority /></div>
          </div>
        </section>
      )}

      <section className="svc-body" id="included">
        <div className="wrap svc-grid">
          <div>
            <h2>{s.what}</h2>
            {s.intro.map((p) => <p key={p} className="intro-p">{p}</p>)}
            <p className="tools">We work with {s.tools.join(", ")}.</p>
          </div>
          <ul className="incl">
            {s.includes.map((x) => (
              <li key={x.title} data-reveal="fade"><h3>{x.title}</h3><p>{x.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rel">
        <div className="wrap">
          <h2>Often combined with</h2>
          <ul>{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`}><strong>{o.name}</strong><span>{o.short}</span></Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
