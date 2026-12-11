import Link from "next/link";
import Words from "@/components/Words";

export default function NotFound() {
  return (
    <section className="phero" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <p className="kick">404</p>
        <h1 style={{ marginTop: 14 }}><Words text="This page isn’t connected." /></h1>
        <p className="lead">The link may be old or mistyped. Start from the homepage or browse our news.</p>
        <div className="actions">
          <Link className="pill pill-ink" href="/">Go to the homepage</Link>
          <Link className="pill pill-line" href="/nieuws">Browse news</Link>
        </div>
      </div>
    </section>
  );
}
