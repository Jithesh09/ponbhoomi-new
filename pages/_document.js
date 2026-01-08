import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: "Renaatus Varam Apartments",
              image: "http://www.renaatusvaram.com/images/apartment.jpg",
              description:
                "Premium apartments for sale at Renaatus Varam with modern amenities and prime location benefits.",
              brand: {
                "@type": "Brand",
                name: "Renaatus",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                bestRating: "5",
                ratingCount: "1226",
              },
              review: [
                {
                  "@type": "Review",
                  author: { "@type": "Person", name: "Suresh Kumar" },
                  datePublished: "2025-01-10",
                  reviewBody:
                    "Great construction quality and timely delivery. The location is excellent and the amenities are worth the price.",
                  name: "High-quality apartments with great location",
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: "5",
                    bestRating: "5",
                  },
                },
                {
                  "@type": "Review",
                  author: { "@type": "Person", name: "Priya R" },
                  datePublished: "2025-01-05",
                  reviewBody:
                    "Very satisfied with the design and ventilation. The staff assisted well during the booking process.",
                  name: "Satisfied with the apartment quality",
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: "4.7",
                    bestRating: "5",
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MM8M6S3H"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="gtm"
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
