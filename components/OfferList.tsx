import Link from "next/link";
import ClaraLogo, { claraWord } from "./ClaraLogo";
import { href, type Lang } from "@/lib/i18n";
import { startsAt, type Page } from "@/lib/site";

/** Plain list: name, one sentence, starting price. */
export default function OfferList({ items, dir, lang }: { items: Page[]; dir: "clara" | "services"; lang: Lang }) {
  return (
    <ul className="olist">
      {items.map((p) => (
        <li key={p.slug} data-in><Link href={href(lang, `/${dir}/${p.slug}`)}><h3>{dir === "clara" ? <ClaraLogo product={claraWord(p.slug)} /> : p.name[lang]}</h3><p>{p.title[lang]}</p><span>{startsAt(p, lang)}</span></Link></li>
      ))}
    </ul>
  );
}
