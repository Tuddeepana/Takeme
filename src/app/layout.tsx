import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const siteUrl = "https://www.taxitissamaharama.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Taxi Tissamaharama | Yala Tours and Sri Lanka Transfers",
    template: "%s | Taxi Tissamaharama",
  },
  description:
    "Book reliable taxi services, Yala National Park transfers, airport transfers, and Sri Lanka tours from Tissamaharama.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Taxi Tissamaharama",
    title: "Taxi Tissamaharama | Yala Tours and Sri Lanka Transfers",
    description:
      "Reliable taxi services, Yala National Park transfers, airport transfers, and Sri Lanka tours from Tissamaharama.",
    images: [
      {
        url: "/images/hero_bg.jpeg",
        width: 1200,
        height: 630,
        alt: "Taxi and tour services in Tissamaharama, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxi Tissamaharama | Yala Tours and Sri Lanka Transfers",
    description:
      "Reliable taxi services, Yala National Park transfers, airport transfers, and Sri Lanka tours from Tissamaharama.",
    images: ["/images/hero_bg.jpeg"],
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: "TakeMeLK Taxi Tissamaharama",
  url: siteUrl,
  image: `${siteUrl}/images/hero_bg.jpeg`,
  telephone: "+94 77 765 6843",
  email: "suranga.sudusinghe84@gmail.com",
  description: metadata.description,
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1225, Vijithapura, 2 Govipola Mawatha",
    addressLocality: "Tissamaharama",
    addressCountry: "LK",
  },
  areaServed: [
    { "@type": "City", name: "Tissamaharama" },
    { "@type": "Place", name: "Yala National Park" },
    { "@type": "Country", name: "Sri Lanka" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased min-h-screen flex flex-col justify-between overflow-x-hidden`}
      >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <NavBar />
        {children}
      <Footer />
      </body>
    </html>
  );
}
