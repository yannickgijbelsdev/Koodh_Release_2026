import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero dark nf">
      <div className="wrap">
        <h1>This page doesn’t exist</h1>
        <p className="lead">The link may be old or mistyped. Start from the homepage or browse our news.</p>
        <div className="actions">
          <Link className="btn btn-light" href="/">Go to the homepage</Link>
          <Link className="btn btn-ghost" href="/nieuws">Browse news</Link>
        </div>
      </div>
    </section>
  );
}
