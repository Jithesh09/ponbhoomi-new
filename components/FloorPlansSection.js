import React, { useState } from 'react';
import FloorPlanPopup from './FloorPlanPopup';

const FloorPlansSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [openPlanIndex, setOpenPlanIndex] = useState(null);

  const plans = [
    {
      type: '2BHK',
      size: '1139 & 1169 sq.ft',
      cta: 'View 2BHK Plans',
      images: [
        { name: '2BHK Plan A', src: '2bhk 1 .png ' },
        { name: '2BHK Plan B', src: '2bhk 2.png' },
        // { name: '2BHK Floorplan', src: 'floor plan 2bhk.png' }, // Replace with actual different image when available
      ],
      badge: 'Popular',
    },
    {
      type: '3BHK',
      size: '1282 & 1407 sq.ft',
      cta: 'View 3BHK Plans',
      images: [
        { name: '3BHK Plan A', src: '3bhk.png' },
        { name: '3BHK Plan B', src: '3 bhk 2.png' },
        // { name: '3BHK FloorPlan', src: 'floor plan 3bhk.png' }, // Replace with actual different image when available
      ],
      badge: 'Spacious',
    },
    {
      type: 'Duplex Customisation',
      size: 'Customisation is Available',
      cta: 'View Premium Plans',
      images: [
        // { name: 'Penthouse Plan A', src: 'pent .png' },
        { name: 'Duplex', src: 'pent-1.png' }, // Replace with actual different image when available
      ],
      badge: 'Luxury',
    },
  ];

  return (
    <section id="residences" className="relative py-4 lg:py-6 overflow-hidden">
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-amber-50/30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Residences
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Floor Plans
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
            <h2 className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest block">
              2BHK & 3BHK Flat for Sale in Kalapatti Coimbatore
            </h2>
            
          </div>
        </div>

        {/* Modern Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-4">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Glassmorphism Card with Graphics */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                {/* Decorative Graphics */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full z-20"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full z-20"></div>
                
                {/* Image Container with Overlay */}
                <div className="relative h-64 sm:h-72 overflow-hidden z-10">
                  <img
                    src={plan.images[0].src}
                    alt={plan.type}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredIndex === index ? 'scale-110' : 'scale-100'
                    }`}
                    onError={(e) => {
                      e.target.src = 'https://api-in.renaatus.com/api/images/9f9273ac-239f-4292-b13b-1cc4bc8a9cf5';
                    }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-luxury-gold/90 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wide rounded-full shadow-lg">
                      {plan.badge}
                    </span>
                  </div>

                  {/* Type Badge on Image */}
                  <div className="absolute bottom-4 left-4">
                    <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-lg px-4 py-2">
                      <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold drop-shadow-lg">
                        {plan.type}
                      </h3>
                    </div>
                  </div>
                </div>
                
                {/* Content Section */}
                <div className="relative z-10 p-6 flex-1 flex flex-col">
                  {/* Size Info */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <svg className="w-4 h-4 brown-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      <span className="text-sm font-medium">{plan.size}</span>
                    </div>
                    {plan.type === 'Premium Unit / Penthouse' && (
                      <div className="mt-2 px-3 py-1.5 bg-gradient-to-r from-luxury-gold/20 to-luxury-brown/20 border border-luxury-gold/30 rounded-lg">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 brown-color flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          <span className="text-xs font-semibold text-luxury-brown">Customization Available</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={() => setOpenPlanIndex(index)}
                    className="mt-auto w-full px-6 py-3 bg-gradient-to-r from-luxury-gold to-luxury-brown text-white text-sm font-semibold uppercase tracking-wide rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span>{plan.cta}</span>
                    <svg className={`w-4 h-4 transition-transform duration-300 ${hoveredIndex === index ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Decorative Border Glow */}
                <div className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 pointer-events-none ${
                  hoveredIndex === index 
                    ? 'border-luxury-gold/50 shadow-[0_0_30px_rgba(212,175,55,0.3)]' 
                    : 'border-transparent'
                }`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floor Plan Popup */}
      {openPlanIndex !== null && (
        <FloorPlanPopup
          isOpen={openPlanIndex !== null}
          images={plans[openPlanIndex]?.images}
          title={`${plans[openPlanIndex]?.type} - ${plans[openPlanIndex]?.size}`}
          onClose={() => setOpenPlanIndex(null)}
        />
      )}
    </section>
  );
};

export default FloorPlansSection;

