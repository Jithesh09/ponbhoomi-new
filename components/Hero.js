import React, { useState, useEffect } from 'react';

const Hero = ({ onDownloadBrochureClick }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Desktop hero slides (keep original building images)
  const desktopSlides = [
    {
      image: '/banners/banner.png',
      title: 'Varam',
      description: 'Planned with purpose — where every space has its place.',
    },
    {
      image: '/banners/banner2.jpg',
      title: 'Renaatus Varam',
      description: "It's the Varam you've been waiting for.",
    },
    {
      image: '/banners/banner3.jpg',
      title: 'Apartment for Sale in Coimbatore',
      description: 'Built Strong. Planned Smart. Equipped for Tomorrow.',
    },
    {
      image: '/banners/banner4.jpg',
      title: 'Flat For Sale in Coimbatore',
      description: 'Built Strong. Planned Smart. Equipped for Tomorrow.',
    },
  ];

  // Mobile hero slides (temporary placeholders; replace with final assets)
  const mobileSlides = [
    {
      image: '/banners/bannerMobile.png',
      title: '2BHK Flat for Sale in Coimbatore',
      description: 'Efficient layouts for modern living.',
    },
    {
      image: '/banners/banner2Mobile.jpg',
      title: '3BHK Flat for Sale in Coimbatore',
      description: 'Open views with thoughtful planning.',
    },
    {
      image: '/banners/banner3Mobile.jpg',
      title: '2BHK Apartment for Sale in Coimbatore',
      description: 'Smart design for everyday ease.',
    },
    {
      image: '/banners/banner4Mobile.jpg',
      title: '3BHK Apartment for Sale in Coimbatore',
      description: 'Smart design for everyday ease.',
    },
  ];

  const isMobileViewport = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  };

  const getSlidesForViewport = () => (isMobileViewport() ? mobileSlides : desktopSlides);

  // Start with desktop slides to avoid SSR/CSR hydration mismatch; swap after mount.
  const [heroSlides, setHeroSlides] = useState(desktopSlides);

  // Handle responsive slide selection
  useEffect(() => {
    const updateSlides = () => {
      const slides = getSlidesForViewport();
      setHeroSlides(slides);
      setCurrentImageIndex(0);
    };

    const resizeHandler = () => updateSlides();

    // Update once after mount to pick correct viewport set
    updateSlides();

    window.addEventListener('resize', resizeHandler);
    return () => window.removeEventListener('resize', resizeHandler);
  }, []);

  // Preload current set of images for smooth transitions
  useEffect(() => {
    heroSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, [heroSlides]);

  // Auto-transition images - works on all devices
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
        setIsTransitioning(false);
      }, 800); // Half of transition duration for smooth crossfade
    }, 6000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const handleDownloadBrochureClick = (e) => {
    e.preventDefault();
    if (onDownloadBrochureClick) {
      onDownloadBrochureClick();
    }
  };


  return (
    <section className="relative flex flex-col overflow-hidden bg-white">
      {/* Hero Banner Image Carousel - Full Screen */}
      <div className="relative w-full h-screen overflow-hidden">
        {heroSlides.map((slide, index) => {
          const isActive = index === currentImageIndex;
          const isNext = index === (currentImageIndex + 1) % heroSlides.length;
          
          return (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-[1600ms] ease-in-out ${
                isActive ? 'opacity-100 z-10' : isNext && isTransitioning ? 'opacity-0 z-20' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-fit object-top"
                loading={index === 0 ? 'eager' : 'lazy'}
                onError={(e) => {
                  // Fallback to first image if any fails
                  e.target.src = heroSlides[0].image;
                }}
              />
            </div>
          );
        })}

        {/* Download Brochure Section - Overlay on Image (Right Side) - Desktop Only */}
        <div className="hidden md:block absolute bottom-0 right-0 w-full px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 lg:pb-12 z-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-end">
              <button
                onClick={handleDownloadBrochureClick}
                className="group relative px-8 py-4 bg-gradient-to-r from-luxury-brown via-luxury-gold to-luxury-brown bg-size-200 bg-pos-0 hover:bg-pos-100 text-white text-base font-semibold uppercase tracking-wide rounded-xl shadow-2xl hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:scale-105 transition-all duration-500 overflow-hidden border-2 border-luxury-gold/50 backdrop-blur-sm"
                style={{
                  backgroundSize: '200% 100%',
                }}
              >
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold via-luxury-brown to-luxury-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                
                {/* Content */}
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Download Brochure</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-xl bg-luxury-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
