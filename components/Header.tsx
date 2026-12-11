"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import mountKoodhLogo from "./koodh-logo-mount";
import { services, site } from "@/lib/site";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/clara", label: "Clara" },
  { href: "/nieuws", label: "News" },
  { href: "/#about", label: "About" },
];

export default function Header() {
  const logoRef = useRef<HTMLSpanElement>(null);
  const [float, setFloat] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const el = logoRef.current;
    if (el && !el.firstChild) mountKoodhLogo(el, { autoplay: true });
    const on = () => setFloat(scrollY > 80);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`hdr${float ? " is-float" : ""}${open ? " is-open" : ""}`}>
      <div className="hdr-bar">
        <Link href="/" className="hdr-logo" aria-label="Koodh, back to the homepage">
          <span ref={logoRef} className="logo" aria-hidden="true" />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="ul">{n.label}</Link>
          ))}
        </nav>
        <a className="pill pill-ink hdr-cta" href={`mailto:${site.email}`}>Email us</a>
        <button className="hdr-burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <i aria-hidden="true" /><i aria-hidden="true" />
        </button>
        <span className="hdr-progress" aria-hidden="true" />
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <ul className="menu-list">
          {services.map((s, i) => (
            <li key={s.slug} style={{ ["--i" as string]: i }}>
              <Link href={`/services/${s.slug}`}><small>{s.number}</small>{s.name}</Link>
            </li>
          ))}
          <li style={{ ["--i" as string]: 4 }}><Link href="/clara"><small>05</small>Clara</Link></li>
          <li style={{ ["--i" as string]: 5 }}><Link href="/nieuws"><small>06</small>News</Link></li>
        </ul>
        <a className="menu-mail" href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </header>
  );
}
