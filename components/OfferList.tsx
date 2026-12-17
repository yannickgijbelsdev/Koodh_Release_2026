import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import type { Page } from "@/lib/site";

/** Plain list: name, one sentence, starting price. */
export default function OfferList({ items, dir, lang }: { items: Page[]; dir: "clara" | "services"; lang: Lang }) {
  return (
    <ul className="olist">
      {items.map((p) => (
        <li key={p.slug} data-in><Link href={href(lang, `/${dir}/${p.slug}`)}><h3>{p.name[lang]}</h3><p>{p.title[lang]}</p><span>{p.offers[0].price[lang]}</span></Link></li>
      ))}
    </ul>
  );
}
