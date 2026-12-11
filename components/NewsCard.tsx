import Image from "next/image";
import Link from "next/link";
import { isSafeImage, type ClaraItem } from "@/lib/clara";

export const fmtDate = (iso?: string) =>
  iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)) : "";

export default function NewsCard({ item, priority = false }: { item: ClaraItem; priority?: boolean }) {
  return (
    <article className="nc">
      <Link href={`/nieuws/${item.slug}`} className="nc-link">
        <div className="nc-img">
          {isSafeImage(item.image_url) ? (
            <Image src={item.image_url} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" priority={priority} />
          ) : null}
        </div>
        <div className="nc-body">
          {item.published_at ? <time dateTime={item.published_at}>{fmtDate(item.published_at)}</time> : null}
          <h3>{item.title}</h3>
        </div>
      </Link>
    </article>
  );
}
