import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    // Small delay to ensure DOM is ready
    setTimeout(() => {
      const element = document.querySelector(targetId);
      if (element) {
        const navbarHeight = 0; // Account for fixed navbar height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: Math.max(0
            , offsetPosition),
          behavior: 'smooth',
        });
      }
    }, 100);
  };

  const handleBookViewing = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    setTimeout(() => {
      const element = document.querySelector('#contact');
      if (element) {
        const navbarHeight = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        });
      }
    }, 100);
  };

  // Handle scroll behavior - show only at header for desktop, always visible on mobile
  useEffect(() => {
    const handleScroll = () => {
      // Keep navbar visible if mobile menu is open
      if (mobileMenuOpen) {
        setIsVisible(true);
        return;
      }

      // On mobile, always show navbar (menu button should be accessible)
      const isMobile = window.innerWidth < 768; // mdd breakpoint
      if (isMobile) {
        setIsVisible(true);
        return;
      }

      // Desktop: Show navbar only at the top (first 200px)
      const currentScrollY = window.scrollY;
      const nearTop = currentScrollY < 200;
      
      if (nearTop) {
        setIsVisible(true);
      } else {
        // Hide navbar for all other sections (desktop only)
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    // Check on mount to set initial state
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [lastScrollY, mobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <nav 
        className={`navbar fixed md:absolute top-0 left-0 right-0 z-40 bg-transparent transition-transform duration-300 ease-in-out ${
          isVisible ? '-translate-y-full' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 sm:h-14 lg:h-16 pt-4 sm:pt-5 lg:pt-6">
            {/* Logo - Left Side (Visible on all screens) */}
            <div className="flex-shrink-0">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                <img 
                  src="/logo.jpeg" 
                  alt="Renaatus Varam" 
                  className="h-11 sm:h-12 mdd:h-16 lg:h-20 w-auto object-contain rounded-lg shadow-mdd border border-white/50 backdrop-blur-sm bg-white/80 "
                  // style={{
                  //   maxWidth: '120px',
                  //   objectPosition: 'center',
                  // }}
                />
              </a>
            </div>

            {/* Navigation Links - Always visible - Ordered as per layout (Desktop only) */}
            <div className="hidden mdd:flex items-center space-x-2 lg:space-x-3">
              <a
                href="#about-renaatus"
                onClick={(e) => handleLinkClick(e, '#about-renaatus')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                ABOUT
              </a>
              <a
                href="#residences"
                onClick={(e) => handleLinkClick(e, '#residences')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                FLOOR PLANS
              </a>
              <a
                href="#amenities"
                onClick={(e) => handleLinkClick(e, '#amenities')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                AMENITIES
              </a>
              <a
                href="#gallery"
                onClick={(e) => handleLinkClick(e, '#gallery')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                GALLERY
              </a>
              <a
                href="#why-varam"
                onClick={(e) => handleLinkClick(e, '#why-varam')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                WHY VARAM
              </a>
              <a
                href="#location"
                onClick={(e) => handleLinkClick(e, '#location')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                LOCATION
              </a>
              <a
                href="#faq"
                onClick={(e) => handleLinkClick(e, '#faq')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                FAQ
              </a>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="text-luxury-brown font-semibold hover:brown-color transition-colors text-xs sm:text-sm font-sans uppercase tracking-wide cursor-pointer bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded shadow-mdd hover:bg-white"
              >
                CONTACT
              </a>
            </div>

            {/* Mobile Menu Button - Right Side - Modern Style */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mdd:hidden text-luxury-brown bg-white/95 backdrop-blur-mdd px-3 py-2 rounded-lg shadow-lg hover:shadow-xl hover:bg-white transition-all duration-300 border border-white/50"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Rendered outside nav to avoid positioning issues */}
      {mobileMenuOpen && (
        <div className="mdd:hidden">
          {/* Backdrop Overlay */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[45] transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />
          
          {/* Slide-in Menu Panel with Graphics */}
          <div 
            className="fixed top-16 right-0 w-[280px] max-w-[80vw] bg-gradient-to-br from-white via-amber-50/30 to-white shadow-2xl z-[50] overflow-hidden rounded-tl-3xl rounded-bl-3xl border border-luxury-gold/20 animate-slide-in-right"
            style={{
              maxHeight: 'calc(100vh - 8rem)',
            }}
          >
            {/* Decorative Graphics Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>
              <div className="absolute top-1/3 right-0 w-24 h-24 bg-gradient-to-l from-luxury-gold/5 to-transparent rounded-l-full"></div>
              <div className="absolute bottom-1/4 left-0 w-20 h-20 bg-gradient-to-r from-luxury-brown/5 to-transparent rounded-r-full"></div>
              
              {/* Subtle Pattern Overlay */}
              <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4af37' fill-opacity='0.4'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v22H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2z'/%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
              </div>
            </div>

            {/* Menu Content */}
            <div className="relative z-10 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 8rem)' }}>
              {/* Close Button - Top Right */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-xl border-b border-luxury-gold/20 px-4 py-2 flex items-center justify-end z-10 rounded-tl-3xl">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-luxury-brown hover:brown-color transition-colors p-2 hover:bg-luxury-gold/10 rounded-lg"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Menu Items */}
              <div className="px-6 py-4 space-y-2">
                <a
                  href="#about-renaatus"
                  onClick={(e) => handleLinkClick(e, '#about-renaatus')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  ABOUT
                </a>
                <a
                  href="#residences"
                  onClick={(e) => handleLinkClick(e, '#residences')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                 FLOOR PLANS
                </a>
                <a
                  href="#amenities"
                  onClick={(e) => handleLinkClick(e, '#amenities')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  AMENITIES
                </a>
                <a
                  href="#gallery"
                  onClick={(e) => handleLinkClick(e, '#gallery')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  GALLERY
                </a>
                <a
                  href="#why-varam"
                  onClick={(e) => handleLinkClick(e, '#why-varam')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  WHY VARAM
                </a>
                <a
                  href="#location"
                  onClick={(e) => handleLinkClick(e, '#location')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  LOCATION
                </a>
                <a
                  href="#faq"
                  onClick={(e) => handleLinkClick(e, '#faq')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  FAQ
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="block text-luxury-brown hover:brown-color hover:bg-white/60 backdrop-blur-sm transition-all duration-300 text-base font-semibold uppercase tracking-wide px-4 py-3.5 rounded-xl border border-transparent hover:border-luxury-gold/30"
                >
                  CONTACT
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add CSS animation for slide-in effect */}
      <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;

