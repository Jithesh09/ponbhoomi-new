import React from 'react';

const AboutRenaatusSection = () => {
  return (
    <section id="about-renaatus" className="relative py-4 lg:py-6 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-amber-50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Content - Centered */}
        <div className="space-y-4 py-3 sm:py-4">
            <div className="inline-block">
              <span className="text-xs font-semibold brown-color uppercase tracking-wider">About</span>
              <div className="flex items-center gap-3 flex-wrap">
                
                <a
                  href="https://renaatus.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 px-4 py-2 text-xs sm:text-sm font-semibold brown-color border border-luxury-gold/50 rounded-lg hover:bg-luxury-gold/10 hover:border-luxury-gold transition-all duration-200 flex items-center gap-2"
                >
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-luxury-brown mt-1">
                  Renaatus Group
                </h2>
                  {/* <span>Renaatus Group</span> */}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="space-y-3 text-gray-700">
              <p className="text-base leading-relaxed">
                Renaatus is a premium real estate developer with a construction legacy spanning 
 <strong className="text-luxury-brown"> four generations  from 1970</strong>.
              </p>
              
              <p className="text-base leading-relaxed">
                With <strong className="text-luxury-brown">50+ years of dedicated construction expertise</strong> in Tamil Nadu and an international presence across India, Maldives, and Mauritius, we deliver proven quality and trust. We have successfully delivered over <strong className="text-luxury-brown">500+ homes</strong> and are the <strong className="text-luxury-brown">No.1 Housing Developer in the Maldives</strong>.
              </p>
              
              <p className="text-base leading-relaxed">
                Our commitment is to crafting luxury living spaces that blend traditional values with modern architecture, ensuring every home reflects exceptional quality, Vastu compliance, and customer satisfaction.
              </p>
            </div>

            {/* Stats - Box Style with Graphics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 pt-4">
              <div className="group relative overflow-hidden bg-gradient-to-br from-white via-amber-50/30 to-white rounded-2xl p-4 sm:p-5 border border-luxury-gold/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                {/* Decorative Graphics */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>
                
                <div className="relative z-10">
                  <div className="text-2xl sm:text-3xl font-bold brown-color mb-1 leading-tight">50+</div>
                  <div className="text-xs sm:text-sm text-gray-700 font-medium">Years Experience</div>
                  <div className="mt-2 h-0.5 w-10 bg-gradient-to-r from-luxury-gold to-luxury-brown rounded-full"></div>
                </div>
              </div>
              <div className="group relative overflow-hidden bg-gradient-to-br from-white via-amber-50/30 to-white rounded-2xl p-4 sm:p-5 border border-luxury-gold/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                {/* Decorative Graphics */}
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-br-full"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-luxury-brown/10 to-transparent rounded-tl-full"></div>
                
                <div className="relative z-10">
                  <div className="text-2xl sm:text-3xl font-bold brown-color mb-1 leading-tight">500+</div>
                  <div className="text-xs sm:text-sm text-gray-700 font-medium">Homes Delivered</div>
                  <div className="mt-2 h-0.5 w-10 bg-gradient-to-r from-luxury-gold to-luxury-brown rounded-full"></div>
                </div>
              </div>
              <div className="group relative overflow-hidden bg-gradient-to-br from-white via-amber-50/30 to-white rounded-2xl p-4 sm:p-5 border border-luxury-gold/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                {/* Decorative Graphics */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/10 to-transparent rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>
                
                <div className="relative z-10">
                  <div className="text-2xl sm:text-3xl font-bold brown-color mb-1 leading-tight">100%</div>
                  <div className="text-xs sm:text-sm text-gray-700 font-medium">Vastu Compliant</div>
                  <div className="mt-2 h-0.5 w-10 bg-gradient-to-r from-luxury-gold to-luxury-brown rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
};

export default AboutRenaatusSection;

