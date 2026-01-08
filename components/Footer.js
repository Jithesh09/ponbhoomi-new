import React, { useState } from 'react';
import PrivacyPolicyPopup from './PrivacyPolicyPopup';

const Footer = () => {
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState(false);

  return (
    <footer id='contact' className="relative bg-luxury-dark text-white pt-0 pb-20 sm:pb-24 overflow-hidden">
      {/* Decorative Graphics */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-luxury-gold/3 rounded-full blur-3xl"></div>
      
      {/* Geometric Graphics */}
      <div className="absolute top-8 right-8 w-24 h-24 border border-luxury-gold/10 rounded-full"></div>
      <div className="absolute bottom-8 left-8 w-16 h-16 border border-luxury-gold/10 rotate-45"></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-luxury-gold/5 rounded-lg rotate-12"></div>
      <div className="absolute bottom-1/3 left-1/4 w-10 h-10 bg-luxury-gold/5 rounded-full"></div>
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-8">
          {/* Office Locations */}
          <div className="relative z-10">
            <div className="space-y-4">
              {/* Corporate Office */}
              <div>
                <p className="text-xs font-semibold brown-color mb-1 uppercase tracking-wide">
                  CORPORATE OFFICE
                </p>
                <p className="text-sm text-gray-300">
                  Renaatus Projects Pvt Ltd.
                </p>
                <p className="text-sm text-gray-300">
                  139/2, 2nd Floor, Kodambakkam High Road
                </p>
                <p className="text-sm text-gray-300">
                  Nungambakkam, Chennai - 600034
                </p>
              </div>

              {/* Head Office */}
              <div>
                <p className="text-xs font-semibold brown-color mb-1 uppercase tracking-wide">
                  HEAD OFFICE
                </p>
                <p className="text-sm text-gray-300">
                  Renaatus Procon Pvt Ltd. (Renacon)
                </p>
                <p className="text-sm text-gray-300">
                  No. 156, Mullamparappu
                </p>
                <p className="text-sm text-gray-300">
                  Erode, Tamilnadu - 638115
                </p>
              </div>

              {/* Site Office */}
              <div>
                <p className="text-xs font-semibold brown-color mb-1 uppercase tracking-wide">
                  SITE OFFICE
                </p>
                <p className="text-sm text-gray-300">
                  Renaatus Realty
                </p>
                <p className="text-sm text-gray-300">
                  #32 Palakaatu Thottam Road
                </p>
                <p className="text-sm text-gray-300">
                  Ratnagiri Nagar, Vilankurichi
                </p>
                <p className="text-sm text-gray-300">
                  Coimbatore - 641035
                </p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="relative z-10">
            <h3 className="text-base sm:text-lg font-serif brown-color mb-4">
              Contact Us
            </h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-300">
                <span className="font-semibold">Phone:</span>{' '}
                <a href="tel:+919500444222" className="hover:brown-color transition-colors">
                  +91 9500444222
                </a>
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-semibold">Email:</span>{' '}
                <a href="mailto:sales@renaatusvaram.com" className="hover:brown-color transition-colors">
                  sales@renaatusvaram.com
                </a>
              </p>
              <p className="text-sm text-gray-300 mt-4" style={{textAlign: 'left'}}>
                <span className="font-semibold">RERA Number:</span>&nbsp;TN/11/BUILDING/0202/2025
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="relative z-10">
            <h3 className="text-base sm:text-lg font-serif brown-color mb-4">
              Quick Links
            </h3>
            <nav className="grid grid-cols-2 gap-2 sm:gap-3">
              <a
                href="#about-renaatus"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                About
              </a>
              <a
                href="#residences"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                Floor Plans
              </a>
              <a
                href="#amenities"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                Amenities
              </a>
              <a
                href="#gallery"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                Gallery
              </a>
              <a
                href="#why-varam"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                Why Varam
              </a>
              <a
                href="#location"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                Location
              </a>
              <a
                href="#faq"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                FAQ
              </a>
              <a
                href="#contact"
                className="text-sm text-gray-300 hover:brown-color transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>

        {/* Social Icons */}
        <div className="relative z-10 border-t border-gray-700/50 pt-6 pb-6">
          <div className="flex items-center justify-center space-x-5 sm:space-x-6">
            <a
              href="https://www.facebook.com/renaatusrealty/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-gray-300 hover:brown-color transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/renaatus.in?igsh=MmVkbmE2Y2Z0amE0&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-300 hover:brown-color transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 3.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5Zm0 2a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 12 10.5Zm4.75-4a.75.75 0 1 1-.75.75.75.75 0 0 1 .75-.75Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/renaatusprojects/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-300 hover:brown-color transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.94 6.5a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0ZM4 9h3.12v9.5H4Zm5.19 0h2.98v1.3h.04a3.27 3.27 0 0 1 2.94-1.62c3.15 0 3.73 2.07 3.73 4.76v5.06h-3.12v-4.49c0-1.07 0-2.45-1.49-2.45s-1.72 1.17-1.72 2.38v4.56H9.19Z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@renaatusprojects"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-gray-300 hover:brown-color transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.6-.8-2-0.8C15.8 4 12 4 12 4h0s-3.8 0-6.8.3c-.5 0-1.3 0-2 .8-.6.6-.8 2.1-.8 2.1S2 8.9 2 10.6v1.8c0 1.7.2 3.4.2 3.4s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9 1.7.2 7.1.3 7.1.3s3.8 0 6.8-.3c.5 0 1.3 0 2-.8.6-.6.8-2.1.8-2.1s.2-1.7.2-3.4v-1.8c0-1.7-.2-3.4-.2-3.4ZM10 14.7V8.6l5.2 3.1Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright - Fixed with padding for static bar */}
        <div className="relative z-10 border-t border-gray-700/50 pt-6 pb-2 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <p className="text-xs sm:text-sm text-gray-400 font-sans">
              Copyright © Renaatus Realty (India) 2025. All Rights Reserved.
            </p>
            <span className="hidden sm:inline text-gray-600">|</span>
            <button
              onClick={() => setIsPrivacyPolicyOpen(true)}
              className="text-xs sm:text-sm text-gray-400 hover:brown-color transition-colors font-sans underline"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy Popup */}
      <PrivacyPolicyPopup
        isOpen={isPrivacyPolicyOpen}
        onClose={() => setIsPrivacyPolicyOpen(false)}
      />
    </footer>
  );
};

export default Footer;
