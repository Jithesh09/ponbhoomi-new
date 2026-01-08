import React, { useState, useEffect, useRef } from 'react';

const ProjectUSP = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const sectionRef = useRef(null);
  const usps = [
    {
      title: 'Luxury Way of Living',
      description: 'Step into a new era of opulent living. We\'ve transformed the vast space, unparalleled privacy, and tranquil hush of an apartment into something extraordinary. Our innovative architecture slashes shared walls, crafting each residence as your exclusive sky-high retreat.',
      icon: '/icons/build.png',
    },
    {
      title: 'Modern in Form. Traditional at Heart.',
      description: 'At Renaatus Varam, we believe a home should be a reflection of your values. Our contemporary architectural design features sleek lines and a sophisticated urban presence, beautifully complemented by a deep respect for tradition. Each residence is thoughtfully crafted in harmony with Vastu principles.',
      icon: '/icons/modern.png',
    },
    {
      title: 'Smart Living, Built In.',
      description: 'Experience a home that\'s as intelligent as it is beautiful. With integrated technology for your safety and convenience, we ensure your home is not just a place to live, but a smarter, safer, and more connected space for you and your family.',
      icon: '/icons/bulb.png',
    },
    {
      title: 'Finish That Feels Like Luxury.',
      description: 'At Renaatus Varam, luxury is in the details. It\'s the elegant fittings that feel solid and timeless, the statement tile accents that add artistry to your space, and the wide-format windows that flood your home with natural light and frame breathtaking views.',
      icon: '/icons/finish-icon.png',
    },
  ];

  const uspImages = [
    'https://api-in.renaatus.com/api/images/9f92720a-6061-45d9-9e76-cd6ff7b69d32',
    'https://api-in.renaatus.com/api/images/9f927394-eaa9-4a8f-aa51-d1d2ba593b71',
    'https://api-in.renaatus.com/api/images/9f9273ac-239f-4292-b13b-1cc4bc8a9cf5',
    'https://api-in.renaatus.com/api/images/9f927404-1d3a-4cf4-8dbe-cc86bdc0d1e0',
  ];

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index]);
            }, index * 200);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('[data-usp-card]');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);


  return (
    <section id="why-varam" className="relative py-4 lg:py-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-white to-amber-100/50"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center mb-4 sm:mb-5">
          <div className="inline-block">
            {/* <span className="text-xs sm:text-sm font-semibold brown-color uppercase tracking-widest mb-2 block">
              Why Choose
            </span> */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-brown mb-2">
              Why Varam?
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold to-luxury-brown mx-auto rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5" ref={sectionRef}>
          {usps.map((usp, index) => {
            const isVisible = visibleItems.includes(index);
            
            return (
              <div
                key={index}
                data-usp-card
                data-index={index}
                className={`group relative transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Glassmorphism Card with Graphics */}
                <div 
                  className="relative overflow-hidden backdrop-blur-xl bg-gradient-to-br from-white via-amber-50/30 to-white border border-luxury-gold/20 rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col"
                >
                  {/* Decorative Graphics */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-luxury-gold/10 to-transparent rounded-bl-full z-10"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-brown/10 to-transparent rounded-tr-full z-10"></div>
                  
                  {/* Subtle background image overlay */}
                  <div className="absolute inset-0 opacity-5 rounded-2xl overflow-hidden z-0">
                    <img
                      src={uspImages[index] || uspImages[0]}
                      alt={usp.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="relative z-20 flex-1 flex flex-col">
                    {/* Icon and Title Row */}
                    <div className="flex items-start gap-4 mb-3">
                      <img className="text-4xl sm:text-5xl flex-shrink-0 transform transition-transform duration-300 group-hover:scale-110"
                        src={usp.icon}
                        alt={usp.title}
                        width={48}
                        height={48}
                      />
                      
                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-luxury-brown font-semibold leading-tight flex-1">
                        {usp.title}
                      </h3>
                    </div>

                    {/* Description - Always visible */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed flex-1">
                      {usp.description}
                    </p>
                  </div>

                  {/* Decorative border glow on hover */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-luxury-gold/0 group-hover:border-luxury-gold/30 transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectUSP;

