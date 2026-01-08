import React, { useState } from 'react';

const PricingSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const benefits = [
    { 
      icon: '/icons/money.png', 
      text: 'Attractive Pricing for Early Buyers',
      description: 'Exclusive rates for early investors'
    },
    { 
      icon: '/icons/archi.png', 
      text: 'Limited Inventory in Preferred Blocks',
      description: 'Choose from premium locations'
    },
    { 
      icon: '/icons/bank.png', 
      text: 'Bank Loan Support from Leading Banks',
      description: 'Easy financing options available'
    },
    { 
      icon: '/icons/surprise.png', 
      text: 'Pre-Booking Offers Available',
      description: 'Special benefits for pre-booking'
    },
  ];

  return (
    <section id="offers" className="relative py-4 lg:py-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-white to-luxury-gold/10"></div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-luxury-brown/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Special Offers
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Pre-Launch Benefits
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Modern Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Glassmorphism Card with Graphics */}
              <div className="group relative overflow-hidden backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-xl p-6 sm:p-7 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 h-full">
                {/* Decorative Graphics */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>

                <div className="relative z-10 flex items-start gap-5">
                  {/* Icon Container */}
                  <div
                    className={`flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      hoveredIndex === index
                        ? "bg-gradient-to-r from-luxury-gold to-luxury-brown scale-110"
                        : "bg-gradient-to-r from-luxury-gold/20 to-luxury-brown/20"
                    }`}
                  >
                    <img
                      src={benefit.icon}
                      alt={benefit.title}
                      className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-base sm:text-lg font-semibold text-luxury-brown mb-2 leading-tight">
                      {benefit.text}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>

                {/* Decorative Accent */}
                <div
                  className={`relative z-10 mt-4 h-0.5 bg-gradient-to-r from-luxury-gold to-luxury-brown rounded-full transition-all duration-300 ${
                    hoveredIndex === index ? "w-full" : "w-0"
                  }`}
                ></div>
              </div>

              {/* Border Glow Effect */}
              <div
                className={`absolute inset-0 rounded-xl border-2 transition-all duration-500 pointer-events-none ${
                  hoveredIndex === index
                    ? "border-luxury-gold/50 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                    : "border-transparent"
                }`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

