import React, { useState } from 'react';

const AmenitiesSection = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  
  const amenities = {
    'Fitness & Wellness': [
      'Fully Equipped Gym',
      'Yoga Deck',
      'Jogging Track',
      'Meditation Zone',
      'Outdoor Fitness Zone',
      'Acupressure Walkway',
      'Swimming Pool',
      'Steam & Sauna',
      'Spa & Wellness Center',
      'Sports Court',
    ],
    'Recreation & Community': [
      'Banquet Hall',
      'Mini Theatre',
      'Indoor Games',
      'Co-working Space',
      'Sky Lounge',
      "Kids' Play Area",
      'Barbecue Counter',
      'Party Area',
      'View Deck',
      'Community Hall',
      'Library & Reading Room',
      'Card Room',
    ],
    'Architecture & Landscape': [
      'Signature Facade',
      'Lush Green Driveway',
      'Landscaped Garden',
      '"A Tree In Your Name" Concept',
      'Grand Entrance Archway',
      'Designed Compound Wall',
      'Rooftop Gardens',
      'Water Features',
      'Sculptural Elements',
      'Outdoor Seating Areas',
    ],
    'Security & Convenience': [
      '24/7 Security',
      'CCTV Surveillance',
      'Intercom Facility',
      'Visitor Management',
      'Power Backup',
      'Water Supply System',
      'Waste Management',
      'Parking Facilities',
      'Elevator Access',
      'Fire Safety Systems',
    ],
    'Lifestyle & Entertainment': [
      'Clubhouse',
      'Game Room',
      'Music Room',
      'Dance Studio',
      'Art & Craft Room',
      'Multi-purpose Hall',
      'Outdoor Amphitheater',
      'BBQ & Grilling Area',
      'Picnic Spots',
      'Walking Trails',
    ],
  };

  const categoryIcons = {
    'Fitness & Wellness': '/icons/gym.png',
    'Recreation & Community': '/icons/celeb.png',
    'Architecture & Landscape': '/icons/archi.png',
    'Security & Convenience': '/icons/shield.png',
    'Lifestyle & Entertainment': '/icons/mask.png',
  };

  const amenityCategories = Object.keys(amenities);

  const toggleCategory = (category) => {
    const newExpanded = expandedCategory === category ? null : category;
    setExpandedCategory(newExpanded);
    
    // Scroll to expanded category on mobile after a short delay to allow animation
    if (newExpanded) {
      setTimeout(() => {
        const element = document.getElementById(`amenity-category-${category.replace(/\s+/g, '-')}`);
        if (element && window.innerWidth < 768) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <section id="amenities" className="relative py-4 lg:py-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-amber-50/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Lifestyle
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              40+ Amenities
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Expandable List */}
        <div className="space-y-3">
          {amenityCategories.map((category, index) => {
            const items = amenities[category];
            const isExpanded = expandedCategory === category;
            
            return (
              <div
                key={index}
                id={`amenity-category-${category.replace(/\s+/g, "-")}`}
                className="group relative"
              >
                {/* Glassmorphism Header with Graphics */}
                <button
                  onClick={() => toggleCategory(category)}
                  className={`group relative overflow-hidden w-full backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-left ${
                    isExpanded ? "rounded-b-none border-b-0" : ""
                  }`}
                >
                  {/* Decorative Graphics */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full"></div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img
                          src={categoryIcons[category]}
                          alt={category}
                          className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                        />

                        <div>
                          <h3 className="text-lg sm:text-xl md:text-2xl font-serif text-luxury-brown font-semibold">
                            {category}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 mt-1">
                            {items.length} amenities
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm brown-color font-semibold hidden sm:block">
                          {isExpanded ? "Hide" : "View All"}
                        </span>
                        <svg
                          className={`w-5 h-5 brown-color transition-transform duration-300 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expandable Content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isExpanded
                      ? "max-h-[800px] sm:max-h-[600px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/60 via-amber-50/20 to-white/60 border border-luxury-gold/20 border-t-0 rounded-b-xl p-5 sm:p-6 shadow-lg">
                    {/* Subtle Graphics for Content Area */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-luxury-gold/5 to-transparent rounded-bl-full"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-luxury-brown/5 to-transparent rounded-tr-full"></div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-3 max-h-[600px] sm:max-h-none overflow-y-auto sm:overflow-visible">
                      {items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex items-center gap-2 sm:gap-3 backdrop-blur-sm bg-white/80 border border-white/50 rounded-lg px-3 sm:px-4 py-1.5 sm:py-2.5 hover:bg-white hover:shadow-md transition-all duration-200 group/item"
                        >
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-luxury-gold to-luxury-brown flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <span className="text-sm sm:text-base text-luxury-brown font-medium group-hover/item:brown-color transition-colors">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;

