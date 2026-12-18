import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import { money, unit } from "@/lib/prices";
import { claras } from "@/lib/site";

/** All Claras in one row: you take the ones you need. */
export default function ClaraRange({ lang }: { lang: Lang }) {
  return (
    <ul className="crange">
      {claras.map((c) => (
        <li key={c.name} data-in>
          <Link href={href(lang, c.page ? `/clara/${c.page}` : "/pricing")}>
            <h3>{c.name}</h3>
            <p>{c.text[lang]}</p>
            <span>{money(c.amount, lang)} <small>{unit("quarter", lang)}</small></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
