import Head from 'next/head';

interface SeoProps {
  title: string;
  description: string;
  url?: string;
  image?: string;
}

const Seo: React.FC<SeoProps> = ({
  title,
  description,
  url = 'https://www.taxitissamaharama.com',
  image = 'https://www.taxitissamaharama.com/images/hero_bg.jpeg',
}) => (
  <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    {/* Open Graph */}
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />

    {/* Twitter Card */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />

    {/* Local Business Structured Data */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TaxiService",
        "name": "TakeMeLK Taxi Tissamaharama",
        "image": image,
        "url": url,
        "telephone": "+94 77 765 6843",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1225, Vijithapura, 2 Govipola Mawatha",
          "addressLocality": "Tissamaharama",
          "addressCountry": "Sri Lanka"
        },
        "priceRange": "$",
        "areaServed": "Sri Lanka",
        "description": description
      })
    }} />
  </Head>
);

export default Seo;