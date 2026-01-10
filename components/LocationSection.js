import React, { useState } from 'react';
import DistanceCalculator from './DistanceCalculator';

const LocationSection = () => {
  const [isDistanceCalculatorOpen, setIsDistanceCalculatorOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null); // Track hovered item
  const locationPoints = [
    { icon: '/icons/flight.png', text: '20 mins – Sevvapet railway station', highlight: true },
    { icon: '/icons/archi2.png', text: '10 mins – Saviour Hospital' },
    { icon: '/icons/villa.png', text: '15 mins – Rakki Cinemas' },
    { icon: '/icons/hat.png', text: '15 mins – Government Medical College' },
    { icon: '/icons/car.png', text: '5 mins – Outer ring road' },
  ];

  return (
    <section
      id="location"
      className="relative py-4 lg:py-6 overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-amber-50/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Location
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Prime Location
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2 text-center">Kalapatti, Coimbatore</p>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full mt-3"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 items-start">
          {/* Location Points - Left Side */}
          <div className="lg:col-span-1 space-y-3">
            {locationPoints.map((point, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative overflow-hidden backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-xl p-3 sm:p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  hoveredIndex === index || (hoveredIndex === null && index === 0) ? 'border-l-4 border-l-luxury-gold' : ''
                }`}
              >
                {/* Decorative Graphics */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>
                
                <div className="relative z-10 flex items-start gap-3">
                  <img className="w-8 h-8 object-contain flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-luxury-gold/20 to-luxury-brown/20 flex items-center justify-center text-xl"
                    src={point.icon}
                    alt={point.text}
                  />
                  <p className="text-sm text-luxury-brown font-medium leading-relaxed pt-1">
                    {point.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Map - Right Side (Reduced Size) */}
          <div className="lg:col-span-2 flex">
            <div className="relative w-full h-full min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] rounded-xl overflow-hidden shadow-2xl border border-white/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7386.460430857815!2d79.9605137!3d13.1320595!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a528f0075944e57%3A0xa060de56c366f3d5!2sGP%20HOMES%20PON%20BHOOMI!5e1!3m2!1sen!2sin!4v1767853089832!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
                title="Location Map"
              ></iframe>
              {/* Overlay gradient for modern look */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/5 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Elegant CTA Button */}
        <div className="text-center">
          <button 
            onClick={() => setIsDistanceCalculatorOpen(true)}
            className="group relative px-4 sm:px-8 py-4 bg-gradient-to-r from-luxury-brown to-luxury-gold text-white text-sm sm:text-base tracking-wide uppercase font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center justify-center sm:justify-center gap-2 text-left sm:text-center">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-left sm:text-center">Check Distance From Your Location</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold to-luxury-brown opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Distance Calculator Popup */}
      <DistanceCalculator
        isOpen={isDistanceCalculatorOpen}
        onClose={() => setIsDistanceCalculatorOpen(false)}
      />
    </section>
  );
};

export default LocationSection;
