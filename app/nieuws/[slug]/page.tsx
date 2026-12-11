import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import Words from "@/components/Words";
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
      <span className="read-bar" aria-hidden="true" />
      <article className="article">
        <header className="art-head wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/nieuws">News</Link></nav>
          <h1><Words text={a.title} /></h1>
          {a.published_at ? <time dateTime={a.published_at}>{fmtDate(a.published_at)}</time> : null}
        </header>
        {isSafeImage(a.image_url) && (
          <figure className="art-figure">
            <Image src={a.image_url} alt={a.title} width={1600} height={1000} priority sizes="(max-width: 1100px) 100vw, 1100px" />
            {caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}
          </figure>
        )}
        <div className="art-body">
          <div dangerouslySetInnerHTML={{ __html: body }} />
          <p className="art-foot"><Link className="ul" href="/nieuws">More news</Link></p>
        </div>
      </article>
    </>
  );
}
