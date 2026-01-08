import "../styles/global.css";
import React from "react";
import dynamic from "next/dynamic";
import Script from "next/script";
import "react-toastify/dist/ReactToastify.css";

// Load ToastContainer only on the client to avoid SSR hook issues
const ToastContainer = dynamic(
  () =>
    import("react-toastify").then((mod) => ({
      default: mod.ToastContainer,
    })),
  { ssr: false }
);

export default function App({ Component, pageProps }) {
  return (
    <>
      {/* Google Tag Manager */}
      <Script id="gtm-script" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MM8M6S3H');`}
      </Script>

      {/* Google Analytics (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-JFY1974T94"
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-JFY1974T94');
        `}
      </Script>

      <Component {...pageProps} />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
