import type { Metadata } from "next";
import Link from "next/link";
import NewsCard from "@/components/NewsCard";
import Words from "@/components/Words";
import { getNews } from "@/lib/clara";
import { site } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "News and projects",
  description: "Projects, launches and updates from Koodh: new websites, Microsoft 365 rollouts, networks and Clara.",
  alternates: { canonical: "/nieuws" },
};

export default async function NewsPage() {
  const news = await getNews();
  const rows = [];
  for (let i = 0; i < news.length; i += 3) rows.push(news.slice(i, i + 3));
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / News</nav>
          <h1><Words text="Recent work and news" /></h1>
          <p className="lead">What we’ve launched, built and set up lately, published through Clara.</p>
        </div>
      </section>
      <section className="news-page">
        <div className="wrap">
          {news.length ? (
            rows.map((r, k) => (
              <div className="deck" data-reveal="deck" key={k} style={{ marginBottom: 40 }}>
                {r.map((n, i) => <NewsCard key={n.id} item={n} i={i} />)}
              </div>
            ))
          ) : (
            <p className="empty">News can’t be loaded right now. Try again in a minute, or e-mail <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          )}
        </div>
      </section>
    </>
  );
}
