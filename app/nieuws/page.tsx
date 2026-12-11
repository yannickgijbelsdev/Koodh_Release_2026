import type { Metadata } from "next";
import NewsCard from "@/components/NewsCard";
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
  return (
    <>
      <section className="page-hero dark">
        <div className="wrap">
          <h1>News and projects</h1>
          <p className="lead">What we’ve launched, built and set up lately, published through Clara.</p>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap">
          {news.length ? (
            <div className="news-grid">
              {news.map((n, i) => <NewsCard key={n.id} item={n} priority={i < 3} />)}
            </div>
          ) : (
            <p className="empty">
              News can’t be loaded right now. Try again in a minute, or e-mail{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a> for recent work.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
