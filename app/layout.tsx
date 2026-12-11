import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./legacy.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MotionRuntime from "@/components/motion/MotionRuntime";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Koodh | ${site.tagline}`, template: "%s | Koodh" },
  description: site.description,
  applicationName: "Koodh",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    siteName: "Koodh",
    locale: "en_US",
    url: "/",
    title: `Koodh | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Koodh logo on a dark navy background" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#070B24", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": `${site.url}/#org`,
            name: "Koodh",
            url: site.url,
            logo: `${site.url}/icon.png`,
            image: `${site.url}/og.png`,
            description: site.description,
            slogan: site.tagline,
            email: site.email,
            identifier: { "@type": "PropertyValue", propertyID: "KVK", value: site.kvk },
            founder: site.founders.map((name) => ({ "@type": "Person", name })),
            areaServed: [{ "@type": "Country", name: "Netherlands" }, { "@type": "Country", name: "Belgium" }],
            sameAs: [site.mediaGroupUrl],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "IT services",
              itemListElement: services.map((s) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
              })),
            },
          }}
        />
        <Header />
        <div className="frame">
          <main id="main">{children}</main>
          <Footer />
        </div>
        <p className="legal">© {new Date().getFullYear()} Koodh · {site.tagline} · KVK {site.kvk}</p>
        <MotionRuntime />
      </body>
    </html>
  );
}
