import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { fmtDate } from "@/components/NewsCard";
import { getArticle, getNews, isSafeImage, plainText } from "@/lib/clara";
import { cleanArticleHtml } from "@/lib/sanitize";
import { site } from "@/lib/site";

export const revalidate = 60;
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
      <article className="article">
        <header className="page-hero dark">
          <div className="wrap narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/nieuws">News</Link>
            </nav>
            <h1>{a.title}</h1>
            {a.published_at ? <time dateTime={a.published_at}>{fmtDate(a.published_at)}</time> : null}
          </div>
        </header>
        <div className="sec white">
          <div className="wrap narrow">
            {isSafeImage(a.image_url) && (
              <figure className="art-hero">
                <Image src={a.image_url} alt={a.title} width={1600} height={1000} priority sizes="(max-width: 860px) 100vw, 800px" />
                {caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}
              </figure>
            )}
            <div className="prose art-body" dangerouslySetInnerHTML={{ __html: body }} />
            <p className="art-foot">
              <Link className="link" href="/nieuws">More news</Link>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
