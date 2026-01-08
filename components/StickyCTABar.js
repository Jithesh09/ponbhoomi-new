import React from 'react';

const StickyCTABar = ({ onDownloadBrochureClick }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-white/80 border-t border-white/20 shadow-2xl z-50 md:hidden">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex items-center justify-center py-2 sm:py-3">
          <div className="flex items-center justify-center w-full sm:w-auto gap-2 sm:gap-1 md:gap-2 lg:gap-4">
            {/* Mobile View: Call and Download Brochure Buttons */}
            <a
              href="tel:+919500444222"
              className="md:hidden flex items-center justify-center flex-1 px-3 py-3 backdrop-blur-md bg-luxury-gold/90 border border-luxury-gold/50 text-white text-sm font-medium hover:bg-luxury-gold transition-all rounded-xl whitespace-nowrap shadow-lg"
            >
              <span className="text-lg mr-2">📞</span>
              <span>Call</span>
            </a>
            <button
              onClick={onDownloadBrochureClick}
              className="md:hidden flex items-center justify-center flex-1 px-3 py-3 backdrop-blur-md bg-gradient-to-r from-luxury-brown to-luxury-gold border border-luxury-gold/50 text-white text-sm font-medium hover:opacity-90 transition-all rounded-xl whitespace-nowrap shadow-lg"
            >
              <span className="text-lg mr-2">📥</span>
              <span>Download Brochure</span>
            </button>
            
            {/* Desktop View: Call and WhatsApp - Desktop Only */}
            <a
              href="tel:+919500444222"
              className="hidden md:flex items-center justify-center space-x-2 px-2 md:px-4 py-1.5 md:py-2 backdrop-blur-md bg-luxury-gold/90 border border-luxury-gold/50 text-white text-xs font-medium hover:bg-luxury-gold transition-all rounded-xl whitespace-nowrap shadow-lg"
            >
              <span>📞</span>
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/919500444222"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center justify-center space-x-2 px-2 md:px-4 py-1.5 md:py-2 backdrop-blur-md bg-green-600/90 border border-green-400/50 text-white text-xs font-medium hover:bg-green-600 transition-all rounded-xl whitespace-nowrap shadow-lg"
            >
              <span>💬</span>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyCTABar;

