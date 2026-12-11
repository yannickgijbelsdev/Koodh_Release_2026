import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNews, isSafeImage } from "@/lib/clara";
import { site } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Work and news",
  description: "Projects, launches and updates from Koodh: new websites, Microsoft 365 rollouts, networks and Clara.",
  alternates: { canonical: "/nieuws" },
};

const fmt = (iso?: string) => (iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)) : "");

export default async function NewsPage() {
  const news = await getNews();
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="crumbs"><Link href="/">Home</Link> / Work</p>
          <h1>Work and news</h1>
          <p className="lead">What we’ve launched, built and set up lately.</p>
        </div>
      </section>
      <section className="list">
        <div className="wrap">
          {news.length ? (
            <ul>
              {news.map((n, i) => (
                <li key={n.id} data-reveal="fade">
                  <Link href={`/nieuws/${n.slug}`}>
                    <span className="thumb">{isSafeImage(n.image_url) ? <Image src={n.image_url} alt="" fill sizes="220px" priority={i < 3} /> : null}</span>
                    <h3>{n.title}</h3>
                    {n.published_at ? <time dateTime={n.published_at}>{fmt(n.published_at)}</time> : <span />}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">The news can’t be loaded right now. Try again in a minute, or e-mail <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          )}
        </div>
      </section>
    </>
  );
}
