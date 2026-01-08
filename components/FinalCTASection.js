import React from 'react';

const FinalCTASection = () => {
  return (
    <section id="contact" className="relative pt-6 lg:pt-8 pb-0 overflow-hidden bg-gradient-to-br from-luxury-brown via-luxury-dark to-luxury-brown border-b-0">
      {/* Enhanced Decorative Graphics */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-luxury-gold/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-luxury-gold/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl"></div>
      
      {/* Geometric Graphics */}
      <div className="absolute top-10 right-10 w-32 h-32 border-2 border-luxury-gold/20 rounded-full"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 border-2 border-luxury-gold/20 rotate-45"></div>
      <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-luxury-gold/10 rounded-lg rotate-12"></div>
      <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-luxury-gold/10 rounded-full"></div>
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="text-center space-y-6">
          {/* Header Section */}
          <div className="space-y-3">
            <div className="inline-block">
              <span className="text-xs font-semibold brown-color uppercase tracking-widest mb-2 block">
                Get In Touch
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-2">
                Ready to Experience Varam?
              </h2>
              <div className="h-0.5 w-16 bg-gradient-to-r from-luxury-gold to-white mx-auto rounded-full"></div>
            </div>
            <p className="text-sm sm:text-base brown-color/80 max-w-xl mx-auto leading-relaxed">
              Our team will respond within 5 minutes. Start your journey to luxury living today.
            </p>
          </div>

          {/* Action Buttons - Stylish Design */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto pt-2">
            <a
              href="tel:+919500444222"
              className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-white/95 backdrop-blur-sm border border-white/50 text-luxury-brown text-sm font-semibold hover:bg-white transition-all rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-[1.02] flex items-center justify-center gap-2.5 overflow-hidden"
            >
              {/* Button Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-white to-amber-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Icon */}
              <div className="relative z-10 w-5 h-5 flex items-center justify-center">
                <svg className="w-5 h-5 brown-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              
              {/* Text */}
              <span className="relative z-10">Call Sales</span>
              
              {/* Shine Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </a>
            
            <a
              href="https://wa.me/919500444222"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-green-500 to-green-600 backdrop-blur-sm border border-green-400/50 text-white text-sm font-semibold hover:from-green-600 hover:to-green-700 transition-all rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-[1.02] flex items-center justify-center gap-2.5 overflow-hidden"
            >
              {/* Button Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M10 10h10v10H10z'/%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
              </div>
              
              {/* Icon */}
              <div className="relative z-10 w-5 h-5 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              
              {/* Text */}
              <span className="relative z-10">WhatsApp</span>
              
              {/* Shine Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;

