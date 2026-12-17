import Image from "next/image";
/** Blurred photo behind a page title. */
export default function PageBg({ src = "/img/work/grk-studio.jpg" }: { src?: string }) {
  return <Image src={src} alt="" fill sizes="100vw" className="bg" priority />;
}
