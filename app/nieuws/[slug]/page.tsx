import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getArticle, getNews, isSafeImage, plainText } from "@/lib/clara";
import { cleanArticleHtml } from "@/lib/sanitize";
import { site } from "@/lib/site";

export const revalidate = 60;

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getNews()).map((n) => ({ slug: n.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  const description = a.excerpt || plainText(a.body ?? "", 158);
  const image = isSafeImage(a.image_url) ? [{ url: a.image_url, alt: a.title }] : undefined;
  return {
    title: a.title,
    description,
    alternates: { canonical: `/nieuws/${a.slug}` },
    openGraph: { type: "article", title: a.title, description, url: `/nieuws/${a.slug}`, publishedTime: a.published_at, images: image },
    twitter: { card: "summary_large_image", title: a.title, description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  // Requests by id (old links) go to the readable URL
  if (a.slug && a.slug !== slug) permanentRedirect(`/nieuws/${a.slug}`);

  const body = cleanArticleHtml(a.body ?? "");
  const caption = a.image_caption_html ? cleanArticleHtml(a.image_caption_html) : "";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: a.title,
          datePublished: a.published_at,
          image: isSafeImage(a.image_url) ? [a.image_url] : undefined,
          mainEntityOfPage: `${site.url}/nieuws/${a.slug}`,
          publisher: { "@id": `${site.url}/#org` },
          author: { "@type": "Organization", name: "Koodh", url: site.url },
        }}
      />
      <article>
        <header className="phead">
          <div className="wrap">
            <p className="crumbs"><Link href="/">Home</Link> / <Link href="/nieuws">Work</Link></p>
            <h1 style={{ fontSize: "clamp(38px, 5.4vw, 84px)", maxWidth: "20ch" }}>{a.title}</h1>
            {a.published_at ? <p className="lead" style={{ fontSize: 16 }}><time dateTime={a.published_at}>{fmtDate(a.published_at)}</time></p> : null}
          </div>
        </header>
        {isSafeImage(a.image_url) && (
          <figure className="art-figure">
            <Image src={a.image_url} alt={a.title} width={1600} height={1000} priority sizes="(max-width: 1200px) 100vw, 1200px" />
            {caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}
          </figure>
        )}
        <div className="art-body">
          <div dangerouslySetInnerHTML={{ __html: body }} />
          <p className="art-foot"><Link href="/nieuws">More work and news</Link></p>
        </div>
      </article>
    </>
  );
}
