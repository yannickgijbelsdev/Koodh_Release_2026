"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import mountKoodhLogo from "./koodh-logo-mount";
import { services, site } from "@/lib/site";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/nieuws", label: "Work" },
  { href: "/clara", label: "Clara" },
  { href: "/#about", label: "About" },
];

/** Plain header that steps aside while you scroll down. */
export default function Header() {
  const logoRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState("");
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
    // Out of the way while you scroll down, back with a solid background when you scroll up
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setState(y < 60 ? "" : y > last ? "is-hidden" : "is-solid");
      last = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header className={`hdr ${open ? "" : state}`}>
        <Link href="/" className="hdr-logo" aria-label="Koodh, back to the homepage">
          <span ref={logoRef} className="logo" aria-hidden="true" />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <a href="#contact">Contact</a>
        </nav>
        <button className="hdr-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Menu">
          {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}
          <Link href="/nieuws">Work</Link>
          <Link href="/clara">Clara</Link>
        </nav>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </>
  );
}
