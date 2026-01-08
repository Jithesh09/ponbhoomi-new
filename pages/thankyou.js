import React from 'react';
import Link from 'next/link';

const THANKYOU_BANNER_DESKTOP =
  'https://api-in.renaatus.com/api/images/9f9276ef-65e8-4bf4-8b62-9d773e342e1f';
const THANKYOU_BANNER_MOBILE =
  'https://api-in.renaatus.com/api/images/9f927796-bd9d-48c6-b9e1-1aa38808f1cc';

// TODO: replace with the actual brochure URL when available.
const BROCHURE_URL = '/brochure.pdf';

const ThankYou = () => {
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 767px)" srcSet={THANKYOU_BANNER_MOBILE} />
          <img
            src={THANKYOU_BANNER_DESKTOP}
            alt="Thank you background"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header strip */}
          <div className="h-2 bg-gradient-to-r from-luxury-gold to-luxury-brown" />

          <div className="p-8 sm:p-10 md:p-12 text-center space-y-6">
            <p className="text-sm uppercase tracking-[0.25em] brown-color font-semibold">
              Thank you
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-luxury-brown">
              We&apos;ll be in touch shortly
            </h2>
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Your interest in Renaatus Varam has been received. Our team will
              reach out with all the details you need. Meanwhile, you can
              download the brochure below.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-4">
              <a
                href={BROCHURE_URL}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-luxury-brown to-luxury-gold text-white font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <span className="mr-2">📥</span> Download Brochure
              </a>
              <Link
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-luxury-gold/60 text-luxury-brown font-semibold bg-white/80 hover:bg-white transition-all"
              >
                ← Back to Home Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;

