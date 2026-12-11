import { permanentRedirect } from "next/navigation";
import { getArticle, isSafeKey } from "@/lib/clara";

// Old article URLs looked like /nieuws/artikel/?id=<uuid>
export default async function LegacyArticle({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  if (id && isSafeKey(id)) {
    const a = await getArticle(id);
    if (a?.slug) permanentRedirect(`/nieuws/${a.slug}`);
  }
  permanentRedirect("/nieuws");
}
