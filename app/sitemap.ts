import type { MetadataRoute } from "next";
import { getNews } from "@/lib/clara";
import { services, site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const news = await getNews();
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${site.url}/clara`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/nieuws`, changeFrequency: "daily", priority: 0.7 },
    ...news.map((n) => ({
      url: `${site.url}/nieuws/${n.slug}`,
      lastModified: n.published_at ? new Date(n.published_at) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
