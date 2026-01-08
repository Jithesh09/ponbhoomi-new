import React from "react";
import Head from "next/head";
import LuxuryResidence from "../components/LuxuryResidence";

export default function Home() {
  return (
    <>
      {/* SEO META TAGS */}
      <Head>
        <title>
          Renaatus Varam: 2BHK, 3BHK Apartment for Sale in Coimbatore
        </title>

        <meta
          name="description"
          content="Buy premium 2BHK & 3BHK apartments at Renaatus Varam in Kalapatti, Coimbatore. Modern amenities, great location, and quality living. Book your dream home today!"
        />

        <link rel="canonical" href="https://www.renaatusvaram.com" />

      </Head>

      {/* PAGE CONTENT */}
      <LuxuryResidence />
    </>
  );
}
