import React, { useState } from 'react';
import GalleryPopup from './GalleryPopup';

const GallerySection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [openGalleryIndex, setOpenGalleryIndex] = useState(null);
  const [showFullGallery, setShowFullGallery] = useState(false);

  const galleryItems = [
    {
      category: 'Exterior Render',
      image: '/gallery/exterior 1.png',
      images: [
        { category: 'Apartment For Sale in Kalapatti', image: '/gallery/exterior 1.png' },
        { category: 'Flat For Sale in Kalapatti', image: '/gallery/exterior 2.png' },
        { category: '2BHK Flat for Sale in Coimbatore', image: '/gallery/exterior 3.png' },
        { category: '3BHK Flat for Sale in Coimbatore', image: '/gallery/exterior 4.png' },
        { category: '2BHK Apartment for Sale in Coimbatore', image: '/gallery/exterior 5.png' },
        { category: '3BHK Apartment for Sale in Coimbatore', image: '/gallery/exterior 6.png' },
      ],
    },
    {
      category: 'Living Room',
      image: '/gallery/living 1.png',
      images: [
        { category: 'Apartment For Sale in Kalapatti', image: '/gallery/living 1.png' },
        // { category: 'Living Room', image: '/gallery/living 2.png' },
      ],
    },
    {
      category: 'Bedrooms',
      image: '/gallery/bedroom 1.png',
      images: [
        { category: 'Flat For Sale in Kalapatti', image: '/gallery/bedroom 1.png' },
        { category: '2BHK Apartment for Sale in Coimbatore', image: '/gallery/bedroom 2.png' },
        { category: 'Renaatus Varam', image: '/gallery/bedroom 3.png' },
        { category: 'Varam', image: '/gallery/bedroom 4.png' },
      ],
    },
    {
      category: 'Kitchen Area',
      image: '/gallery/kitchen 1.png',
      images: [
        { category: 'Kitchen Area', image: '/gallery/kitchen 1.png' },
        // { category: 'Kitchen Area', image: '/gallery/kitchen 2.png' },
      ],
    },
    {
      category: 'Restroom',
      image: '/gallery/restroom 1.png',
      images: [
        { category: '2BHK Apartment for Sale in Coimbatore', image: '/gallery/restroom 1.png' },
        { category: 'Apartment for Sale in Coimbatore', image: '/gallery/restroom 2.png' },
        { category: 'Flat For Sale in Coimbatore', image: '/gallery/restroom 3.png' },
      ],
    },
    {
      category: 'Amenities Visuals',
      image: '/gallery/amenities 1.png',
      images: [
        { category: '2BHK Flat for Sale in Coimbatore', image: '/gallery/amenities 1.png' },
        { category: '3BHK Flat for Sale in Coimbatore', image: '/gallery/amenities 2.png' },
        { category: '2BHK Apartment for Sale in Coimbatore', image: '/gallery/amenities 3.png' },
        { category: '3BHK Apartment for Sale in Coimbatore', image: '/gallery/amenities 4.png' },
        { category: 'Apartment For Sale in Kalapatti', image: '/gallery/amenities 5.png' },
        { category: 'Flat For Sale in Kalapatti', image: '/gallery/amenities 6.png' },
      ],
    },
    {
      category: 'Dining',
      image: '/gallery/dining 1.png',
      images: [
        { category: 'Varam', image: '/gallery/dining 1.png' },
        { category: '2BHK Apartment for Sale in Coimbatore', image: '/gallery/dining 2.png' },
      ],
    },
    {
      category: 'Landscape',
      image: '/gallery/landscape 1.png',
      images: [
        { category: 'Renaatus Varam', image: '/gallery/landscape 1.png' },
        { category: 'Apartment for Sale in Coimbatore', image: '/gallery/landscape 2.png' },
        { category: 'Flat For Sale in Coimbatore', image: '/gallery/landscape 3.png' },
      ],
    },
  ];

  // All images for full gallery
  const allGalleryImages = galleryItems.map(item => ({
    category: item.category,
    image: item.image,
  }));

  return (
    <section id="gallery" className="relative py-4 lg:py-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-amber-50/30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Visuals
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Project Gallery
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Modern Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setOpenGalleryIndex(index)}
            >
              {/* Glassmorphism Card with Graphics */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Decorative Graphics */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full z-10"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full z-10"></div>
                {/* Image Container */}
                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.category}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredIndex === index ? 'scale-110' : 'scale-100'
                    }`}
                    onError={(e) => {
                      e.target.src = 'https://api-in.renaatus.com/api/images/9f9375c0-3728-4aae-8c58-015864300cf8';
                    }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category Label - Appears on Hover */}
                  <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
                    hoveredIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  }`}>
                    <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-lg px-4 py-2">
                      <p className="text-white font-semibold text-sm sm:text-base text-center drop-shadow-lg">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  {/* View Icon - Appears on Hover */}
                  <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                    hoveredIndex === index ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}>
                    <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-full p-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Category Badge - Always Visible */}
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wide rounded-md">
                    {item.category.split(' ')[0]}
                  </span>
                </div>
              </div>

              {/* Decorative Border Glow */}
              <div className={`absolute inset-0 rounded-xl border-2 transition-all duration-500 pointer-events-none ${
                hoveredIndex === index 
                  ? 'border-luxury-gold/50 shadow-[0_0_30px_rgba(212,175,55,0.3)]' 
                  : 'border-transparent'
              }`}></div>
            </div>
          ))}
        </div>

        {/* Elegant CTA Button */}
        {/* <div className="text-center">
          <button 
            onClick={() => setShowFullGallery(true)}
            className="group relative px-8 py-4 bg-gradient-to-r from-luxury-brown to-luxury-gold text-white text-sm sm:text-base tracking-wide uppercase font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              View Full Gallery
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold to-luxury-brown opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div> */}
      </div>

      {/* Category Gallery Popup */}
      {openGalleryIndex !== null && galleryItems[openGalleryIndex] && (
        <GalleryPopup
          isOpen={openGalleryIndex !== null}
          images={galleryItems[openGalleryIndex].images || [{ category: galleryItems[openGalleryIndex].category, image: galleryItems[openGalleryIndex].image }]}
          category={galleryItems[openGalleryIndex].category}
          initialIndex={0}
          onClose={() => setOpenGalleryIndex(null)}
        />
      )}

      {/* Full Gallery Popup */}
      {showFullGallery && (
        <GalleryPopup
          isOpen={showFullGallery}
          images={allGalleryImages}
          category="Full Gallery"
          initialIndex={0}
          onClose={() => setShowFullGallery(false)}
        />
      )}
    </section>
  );
};

export default GallerySection;

