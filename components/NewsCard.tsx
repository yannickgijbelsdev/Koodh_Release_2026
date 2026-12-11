import Image from "next/image";
import Link from "next/link";
import { isSafeImage, type ClaraItem } from "@/lib/clara";

export const fmtDate = (iso?: string) =>
  iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)) : "";

export default function NewsCard({ item, i = 0 }: { item: ClaraItem; i?: number }) {
  return (
    <article className="card" style={{ ["--i" as string]: i % 3 }}>
      <Link href={`/nieuws/${item.slug}`} className="card-link">
        <div className="card-img">
          {isSafeImage(item.image_url) ? <Image src={item.image_url} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" /> : <span className="card-ph" />}
        </div>
        <div className="card-body">
          {item.published_at ? <time dateTime={item.published_at}>{fmtDate(item.published_at)}</time> : null}
          <h3>{item.title}</h3>
          <span className="card-more">Read the story</span>
        </div>
      </Link>
    </article>
  );
}
