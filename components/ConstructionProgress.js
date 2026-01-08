import React, { useState, useEffect } from 'react';

const ConstructionProgress = () => {
  // Construction progress percentage and as-of date
  const progressPercentage = 7;
  const asOfDay = '04';
  const asOfMonth = 'Sep';

  // Image slider state
  const images = [
    '/progress/progress3.webp',
    '/progress/progress4.png',
    // '/progress/progress1.webp',
    '/progress/progress2.webp',
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="relative py-4 lg:py-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-white to-amber-100/50"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Project Status
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Construction Progress
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-[0.32fr_0.68fr] gap-10 lg:gap-14 items-center">
          {/* Vertical timeline + date badge (desktop only) */}
          <div className="hidden lg:block absolute left-[40%] top-8 bottom-8 pointer-events-none z-0">
            <div className="h-full w-px bg-gradient-to-b from-luxury-gold/60 via-luxury-brown/40 to-luxury-gold/20"></div>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-luxury-brown to-luxury-gold text-white shadow-xl border border-white/40">
                <div className="text-center leading-tight">
                  <div className="text-lg font-semibold">{asOfDay}</div>
                  <div className="text-xs uppercase tracking-wide">{asOfMonth}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Left Side - Pie Chart */}
          <div className="relative flex justify-center lg:justify-end z-10">
            <div className="relative w-[240px] h-[240px] flex items-center justify-center">
              {/* Decorative Background */}
              <div className="absolute -inset-4 bg-gradient-to-br from-luxury-gold/10 via-white to-luxury-brown/10 rounded-full blur-xl"></div>

              {/* Pie Chart Container */}
              <div className="relative bg-white rounded-full w-[220px] h-[220px] shadow-2xl border border-luxury-gold/20 flex items-center justify-center">
                {/* SVG Pie Chart */}
                <svg
                  width="220"
                  height="220"
                  viewBox="0 0 220 220"
                  className="transform -rotate-90"
                >
                  {/* Background Circle */}
                  <circle
                    cx="110"
                    cy="110"
                    r="88"
                    fill="none"
                    stroke="#f3f4f6"
                    strokeWidth="16"
                  />

                  {/* Progress Arc */}
                  <circle
                    cx="110"
                    cy="110"
                    r="88"
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 88 * (progressPercentage / 100)} ${2 * Math.PI * 88}`}
                    className="transition-all duration-1000 ease-out"
                  />

                  {/* Gradient Definition */}
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#8b4513" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <div
                    className={`font-bold text-luxury-brown ${
                      progressPercentage >= 100 ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'
                    }`}
                  >
                    {progressPercentage}%
                  </div>
                  <div className="text-sm font-medium text-gray-600 mt-1">
                    Complete
                  </div>
                  <div className="mt-2 px-3 py-1 rounded-full bg-gradient-to-r from-luxury-brown to-luxury-gold text-white text-xs font-semibold shadow-md border border-white/30">
                    As of {asOfDay} {asOfMonth}
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-luxury-gold/20 to-transparent rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-tr from-luxury-brown/20 to-transparent rounded-full"></div>
            </div>
          </div>

          {/* Right Side - Image Slider */}
          <div className="relative lg:justify-start z-10">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Decorative Graphics */}
              <div className="absolute top-4 left-4 w-16 h-16 bg-gradient-to-br from-luxury-gold/20 to-transparent rounded-full z-10"></div>
              <div className="absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-tl from-luxury-brown/20 to-transparent rounded-full z-10"></div>

              {/* Image Container */}
              <div className="relative w-full h-[350px] sm:h-[420px] overflow-hidden">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Construction Progress ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                    onError={(e) => {
                      e.target.src = 'https://api-in.renaatus.com/api/images/9f9375c0-3728-4aae-8c58-015864300cf8';
                    }}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-luxury-brown p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Previous image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-luxury-brown p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Next image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'bg-luxury-gold w-6'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConstructionProgress;
