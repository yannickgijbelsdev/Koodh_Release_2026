import Link from "next/link";
import ClaraScreens from "./ClaraScreens";
import { claraProducts, demoMail } from "@/lib/site";

/** Pinned section: the product text and the screen change as you scroll. */
export default function ClaraShowcase({ heading = "Meet Clara", level = "h2", link = true }: { heading?: string; level?: "h1" | "h2"; link?: boolean }) {
  const H = level;
  return (
      <section className="clara" data-progress="pin" data-steps={3} data-active="0" aria-labelledby="clara-h">
        <div className="clara-stick">
          <div className="wrap clara-grid">
            <div className="clara-txt">
              <p className="kick">Our own software</p>
              <H id="clara-h">{heading}</H>
              <div className="clara-items">
                {claraProducts.map((p, i) => (
                  <div className="clara-item" data-i={i} key={p.name}>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <a className="ul" href={demoMail(p.name)}>Request a demo of {p.name}</a>
                  </div>
                ))}
              </div>
              <div className="clara-dots" aria-hidden="true">{claraProducts.map((p, i) => <i key={p.name} data-i={i} />)}</div>
              {link && <Link className="pill pill-line" href="/clara">More about Clara</Link>}
            </div>
            <ClaraScreens />
          </div>
        </div>
      </section>
  );
}
