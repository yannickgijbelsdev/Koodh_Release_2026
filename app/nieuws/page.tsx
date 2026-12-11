import type { Metadata } from "next";
import { NewsStack, PageHead } from "@/components/Blocks";
import { getNews } from "@/lib/clara";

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
      <PageHead
        crumbs={[{ href: "/", label: "Home" }, { label: "News" }]}
        title="Latest news."
        lead="What we’ve launched, built and set up lately, published through Clara."
        small
        seed={17}
      />
      <section aria-label="All news">
        <NewsStack items={news} />
      </section>
    </>
  );
}
