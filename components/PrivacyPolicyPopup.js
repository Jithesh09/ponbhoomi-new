import React, { useEffect } from 'react';

const PrivacyPolicyPopup = ({ isOpen, onClose }) => {
  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Popup Content */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-luxury-brown to-luxury-gold p-6 text-white">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold">Privacy Policy</h2>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="prose prose-sm sm:prose-base max-w-none text-gray-700 space-y-4">
            <p className="text-sm text-gray-500 mb-6">Last updated: January 2025</p>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">1. Introduction</h3>
              <p>
                Renaatus Realty (India) ("we," "our," or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you visit our website renaatusvaram.com.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">2. Information We Collect</h3>
              <p className="mb-2">We may collect information that you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Name and contact information (phone number, email address)</li>
                <li>Property preferences and requirements</li>
                <li>Information submitted through forms on our website</li>
                <li>Any other information you choose to provide</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">3. How We Use Your Information</h3>
              <p className="mb-2">We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Respond to your inquiries and provide customer service</li>
                <li>Send you information about our properties and services</li>
                <li>Process your requests for brochures, site visits, and other services</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">4. Information Sharing</h3>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share 
                your information only with trusted service providers who assist us in operating our website 
                and conducting our business, subject to confidentiality agreements.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">5. Data Security</h3>
              <p>
                We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">6. Your Rights</h3>
              <p className="mb-2">You have the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Access and receive a copy of your personal information</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt-out of marketing communications</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">7. Cookies and Tracking</h3>
              <p>
                Our website may use cookies and similar tracking technologies to enhance your experience. 
                You can set your browser to refuse cookies, but this may limit some functionality.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">8. Third-Party Links</h3>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the 
                privacy practices of these external sites.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">9. Changes to This Policy</h3>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-luxury-brown mb-3">10. Contact Us</h3>
              <p className="mb-2">If you have questions about this Privacy Policy, please contact us:</p>
              <p className="mb-1">
                <strong>Email:</strong> sales@renaatusvaram.com
              </p>
              <p className="mb-1">
                <strong>Phone:</strong> +91 9500444222
              </p>
              <p>
                <strong>Address:</strong> #32 Palakaatu Thottam Road, Ratnagiri Nagar, Vilankurichi, 
                Coimbatore - 641035, Tamil Nadu, India
              </p>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-luxury-brown to-luxury-gold text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPopup;

