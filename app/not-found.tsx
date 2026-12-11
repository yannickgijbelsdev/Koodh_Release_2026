import Link from "next/link";
import { Arrow, PageHead } from "@/components/Blocks";

export default function NotFound() {
  return (
    <PageHead crumbs={[{ href: "/", label: "Home" }, { label: "404" }]} title="This page doesn’t exist." lead="The link may be old or mistyped. Start from the homepage or browse our news." seed={404}>
      <div className="actions">
        <Link className="btn white" href="/">Go to the homepage <Arrow /></Link>
        <Link className="btn glass" href="/nieuws">Browse news</Link>
      </div>
    </PageHead>
  );
}
