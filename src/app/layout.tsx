import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallBar from "@/components/StickyCallBar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.brandFullName} | اتصل ${SITE_CONFIG.phoneDisplay}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "شركة تنظيف منازل وشقق وفلل وفنادق ومسابح بمكة المكرمة. تنظيف بالبخار للكنب والسجاد والستائر والمساجد، تنظيف وعزل خزانات، مكافحة حشرات والنمل الأبيض ودفنيات الأرضة. اتصل الآن 0542030601.",
  keywords: [
    "شركة تنظيف منازل بمكة",
    "شركة تنظيف شقق بمكة",
    "شركة تنظيف فلل بمكة",
    "شركة تنظيف فنادق بمكة",
    "شركة تنظيف مسابح بمكة",
    "شركة تنظيف بالبخار بمكة",
    "تنظيف كنب وسجاد وستائر بمكة",
    "تنظيف مساجد بالبخار بمكة",
    "تنظيف وعزل خزانات بمكة",
    "مكافحة حشرات بمكة",
    "مكافحة النمل الابيض بمكة",
    "مكافحة دفنيات النمل الابيض بمكة",
    "مكافحة العتة بمكة",
    "مكافحة صراصير وبق وفئران ووزغ بمكة",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_CONFIG.domain}/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.brandFullName,
    title: `${SITE_CONFIG.brandFullName} | ${SITE_CONFIG.phoneDisplay}`,
    description:
      "خدمات التنظيف الشامل والبخار وعزل الخزانات ومكافحة الحشرات والنمل الأبيض في جميع أحياء مكة المكرمة.",
  },
  verification: {
    google: "to_tba_LDtYliPQsNtphLnYxfI0LL9r4v9UcqMnWWvk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  other: {
    "geo.region": "SA-02",
    "geo.placename": "Makkah Al-Mukarramah",
    "geo.position": `${SITE_CONFIG.geo.latitude};${SITE_CONFIG.geo.longitude}`,
    ICBM: `${SITE_CONFIG.geo.latitude}, ${SITE_CONFIG.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.domain}/#business`,
    name: SITE_CONFIG.brandFullName,
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.phoneTel,
    priceRange: "$$",
    areaServed: {
      "@type": "City",
      name: SITE_CONFIG.city,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: SITE_CONFIG.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };

  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <StickyCallBar />
      </body>
    </html>
  );
}
