import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import AboutRenaatusSection from './AboutRenaatusSection';
import AboutVaramSection from './AboutVaramSection';
import FloorPlansSection from './FloorPlansSection';
import AmenitiesSection from './AmenitiesSection';
import GallerySection from './GallerySection';
import PricingSection from './PricingSection';
import BankAssociationsSection from './BankAssociationsSection';
import ProjectUSP from './ProjectUSP';
import ConstructionProgress from './ConstructionProgress';
import LocationSection from './LocationSection';
import TrustBar from './TrustBar';
import FAQSection from './FAQSection';
import StickyCTABar from './StickyCTABar';
import Footer from './Footer';
import DownloadBrochureForm from './DownloadBrochureForm';
import Link from 'next/link';

const LuxuryResidence = () => {
  const [isDownloadFormOpen, setIsDownloadFormOpen] = useState(false);
  const autoTimerRef = useRef(null);
  const retryTimerRef = useRef(null);

  // Time constants
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  const ONE_MINUTE = 60 * 1000;
  const INITIAL_DELAY = 12000; // 12 seconds

  // Check if user has submitted recently
  const hasSubmittedRecently = () => {
    if (typeof window === 'undefined') return false;
    const submittedAt = localStorage.getItem("brochure_submitted_at");
    return submittedAt && (Date.now() - Number(submittedAt) < TWENTY_FOUR_HOURS);
  };

  // Check if enough time has passed since last close
  const canShowAfterClose = () => {
    if (typeof window === 'undefined') return true;
    const closedAt = localStorage.getItem("brochure_closed_at");
    return !closedAt || (Date.now() - Number(closedAt) > ONE_MINUTE);
  };

  // Initial auto-show after 12 seconds
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // const shouldShow = !hasSubmittedRecently() && canShowAfterClose();
    const shouldShow = !hasSubmittedRecently();
    
    if (shouldShow) {
      autoTimerRef.current = setTimeout(() => {
        setIsDownloadFormOpen(true);
      }, INITIAL_DELAY);
    }

    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, []);

  // Retry logic when popup is closed
  useEffect(() => {
    // Only set retry timer when popup closes
    if (!isDownloadFormOpen) {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      
      retryTimerRef.current = setTimeout(() => {
        const shouldShow = !hasSubmittedRecently() && canShowAfterClose();
        if (shouldShow) {
          setIsDownloadFormOpen(true);
        }
      }, ONE_MINUTE);
    }

    return () => {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, [isDownloadFormOpen]); // Removed isInitialLoad dependency

  const handleOpenDownloadForm = () => {
    if (hasSubmittedRecently()) {
      alert("You've already submitted the form recently. Please try again after 24 hours.");
      return;
    }
    setIsDownloadFormOpen(true);
  };

  const handleCloseDownloadForm = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("brochure_closed_at", Date.now().toString());
    }
    setIsDownloadFormOpen(false);
  };

  const handleFormSuccess = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("brochure_submitted_at", Date.now().toString());
      // Clear closed time so it doesn't interfere with 24-hour logic
      localStorage.removeItem("brochure_closed_at");
    }
    setIsDownloadFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <StickyCTABar onDownloadBrochureClick={handleOpenDownloadForm} />
      
      <main className="pb-20">
        <Hero onDownloadBrochureClick={handleOpenDownloadForm} />
        <AboutRenaatusSection />
        <AboutVaramSection />
        <FloorPlansSection />
        <AmenitiesSection />
        <GallerySection />
        <PricingSection />
        <BankAssociationsSection />
        <ProjectUSP />
        <ConstructionProgress />
        <LocationSection />
        <TrustBar />
        <FAQSection />
      </main>

      <Footer />

      {/* Download Brochure Popup */}
      <DownloadBrochureForm
        isOpen={isDownloadFormOpen}
        onClose={handleCloseDownloadForm}
        onSuccess={handleFormSuccess}
      />

      {/* Enquire Now Button */}
      <button
        onClick={handleOpenDownloadForm}
        className="side-enquiry-button hidden lg:block"
        style={{
          position: "fixed",
          top: "50%",
          right: 0,
          transform: "translateY(-50%)",
          background: "linear-gradient(135deg, #D4AF37, #3C2414)",
          color: "#fff",
          padding: "12px 8px",
          borderTopLeftRadius: "8px",
          borderBottomLeftRadius: "8px",
          zIndex: 1000,
          writingMode: "vertical-rl",
          fontWeight: "600",
        }}
      >
        Enquire Now
      </button>
    </div>
  );
};

export default LuxuryResidence;