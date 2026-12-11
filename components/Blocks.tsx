import Image from "next/image";
import Link from "next/link";
import Tunnel from "./motion/Tunnel";
import * as V from "@/lib/visuals";
import { isSafeImage, type ClaraItem } from "@/lib/clara";
import { claraProducts, demoMail, site, type Service, type Visual as VisualName } from "@/lib/site";

const visualHtml: Record<VisualName, string> = {
  websites: V.vis_websites,
  microsoft365: V.vis_microsoft365,
  xink: V.vis_xink,
  networks: V.vis_networks,
  itmanagement: V.vis_itmanagement,
  support: V.vis_support,
};

export function Eyebrow({ children }: { children: string }) {
  return <span className="eyebrow" dangerouslySetInnerHTML={{ __html: `${V.beak} ${children}` }} />;
}

export function Arrow() {
  return <span className="go" dangerouslySetInnerHTML={{ __html: V.arrow }} />;
}

/** One of the animated mini interfaces (browser, orbit, signatures, network chart, ...). */
export function Visual({ name }: { name: VisualName }) {
  return <div className="vis-wrap" dangerouslySetInnerHTML={{ __html: visualHtml[name] }} />;
}

/** Full-screen sticky service banner with its own animated interface. */
export function ServiceBanner({ s, i, visual, heading = "h3" }: { s: Service; i: number; visual?: VisualName; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <article className="sv" style={{ ["--i" as string]: i }}>
      <div className="sv-t">
        <span className="k">{s.kicker}</span>
        <H>{s.name}</H>
        <p className="what">{s.what}</p>
        <p>{s.summary}</p>
        <ul>{s.includes.slice(0, 4).map((x) => <li key={x.title}>{x.title}</li>)}</ul>
        <div className="sv-actions">
          <Link className="btn white" href={`/services/${s.slug}`} aria-label={`More about ${s.name}`}>
            Learn more <Arrow />
          </Link>
          <a className="btn glass" href={`mailto:${site.email}?subject=${encodeURIComponent(s.name)}`}>Let’s talk</a>
        </div>
      </div>
      <Visual name={visual ?? s.visuals[0]} />
    </article>
  );
}

export function ClaraStack({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const variants = ["a", "b", "c"];
  return (
    <div className="stack">
      {claraProducts.map((p, i) => (
        <article key={p.name} className={`sc ${variants[i]}`} style={{ ["--i" as string]: i }}>
          <div className="l">
            <div><small>{p.use}</small><H>{p.name}</H></div>
            <div>
              <p>{p.text}</p>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
          <div className="circle"><img src={p.logo} alt={`${p.name} logo`} loading="lazy" /></div>
          <div className="r">
            <a className="visit demo" href={demoMail(p.name)}>Request a demo <i>→</i></a>
          </div>
        </article>
      ))}
    </div>
  );
}

/** News as stacked banners, rendered on the server from Clara. */
export function NewsStack({ items }: { items: ClaraItem[] }) {
  const variants = ["a", "b", "c"];
  if (!items.length) return <p className="news-empty">News can’t be loaded right now. Try again in a minute.</p>;
  return (
    <div className="stack">
      {items.map((it, i) => (
        <article key={it.id} className={`sc news ${variants[i % 3]}`} style={{ ["--i" as string]: i }}>
          <div className="l"><div><small>{it.category?.name ?? "News"}</small><h3>{it.title}</h3></div></div>
          <div className="circle">
            {isSafeImage(it.image_url) ? (
              <Image src={it.image_url} alt="" width={680} height={680} sizes="(max-width: 820px) 52vw, 340px" />
            ) : null}
          </div>
          <div className="r">
            <Link className="visit" href={`/nieuws/${it.slug}`}>Read more <i>→</i></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Sub page header: a smaller hero with its own tunnel of floating panels. */
export function PageHead({
  crumbs, title, lead, small = false, children, seed = 41,
}: { crumbs: { href?: string; label: string }[]; title: string; lead?: string; small?: boolean; children?: React.ReactNode; seed?: number }) {
  return (
    <header className={`phead${small ? " small" : ""}`}>
      <Tunnel n={small ? 18 : 26} seed={seed} speed={small ? 70 : 100} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal="left">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && <span aria-hidden="true">/ </span>}
              {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
        <h1 data-reveal="blur">{title}</h1>
        {lead && <p className="lead" data-reveal="up">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
