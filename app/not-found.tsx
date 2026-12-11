import Link from "next/link";

export default function NotFound() {
  return (
    <section className="phead" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <p className="crumbs">404</p>
        <h1>This page doesn’t exist.</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <p className="links"><Link href="/">Go to the homepage</Link><Link href="/nieuws">See our work</Link></p>
      </div>
    </section>
  );
}
