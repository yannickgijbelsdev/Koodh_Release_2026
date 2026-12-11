"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import KoodhLogo from "./KoodhLogo";
import { services, site } from "@/lib/site";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/clara", label: "Clara" },
  { href: "/nieuws", label: "News" },
  { href: "/#about", label: "About" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="hdr-logo" aria-label="Koodh, back to the homepage">
          <KoodhLogo />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a className="btn btn-light hdr-cta" href={`mailto:${site.email}`}>
          Email us
        </a>
        <button
          className="hdr-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="burger" />
        </button>
      </div>
      <div id="mobile-menu" className="mnav" hidden={!open}>
        <div className="wrap">
          <p className="mnav-h">Services</p>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
          <p className="mnav-h">Koodh</p>
          {nav.slice(1).map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <a className="btn btn-light" href={`mailto:${site.email}`}>
            Email {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}
