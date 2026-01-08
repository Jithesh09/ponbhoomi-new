import React, { useState, useEffect, useRef } from 'react';

const FloorPlanPopup = ({ isOpen, images, title, onClose }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  // Gallery navigation functions
  const nextImage = () => {
    if (!images || images.length === 0) return;
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    if (!images || images.length === 0) return;
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const selectImage = (index) => {
    if (!images || images.length === 0) return;
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setCurrentImageIndex(index);
  };

  // Reset zoom and position when popup opens/closes
  useEffect(() => {
    if (isOpen) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
      setCurrentImageIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle click outside to close and keyboard navigation
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (!isOpen) return;

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          prevImage();
          break;
        case 'ArrowRight':
          event.preventDefault();
          nextImage();
          break;
        case 'Escape':
          event.preventDefault();
          onClose();
          break;
        default:
          break;
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, prevImage, nextImage]);

  // Handle wheel zoom
  const handleWheel = (e) => {
    if (!isOpen) return;
    e.preventDefault();
    
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newScale = Math.min(Math.max(scale + delta, 0.5), 3);
    setScale(newScale);
  };

  // Handle touch pinch zoom
  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      setDragStart({ distance, scale });
    } else if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX - position.x, y: e.touches[0].clientY - position.y });
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      const newScale = Math.min(Math.max((distance / dragStart.distance) * dragStart.scale, 0.5), 3);
      setScale(newScale);
    } else if (e.touches.length === 1 && isDragging) {
      e.preventDefault();
      setPosition({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y,
      });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Handle mouse drag
  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Reset zoom
  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onWheel={handleWheel}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        ref={containerRef}
        className="relative w-full h-full max-w-7xl max-h-[90vh] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50 overflow-hidden flex flex-col"
      >
        {/* Header with Navigation and Close Button */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200/50">
          <div className="flex items-center gap-4">
            {/* Navigation Arrows */}
            {images && images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-luxury-brown brown-color transition-colors p-2 bg-white/80 rounded-lg"
                  aria-label="Previous image"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="text-sm text-luxury-brown font-medium">
                  {currentImageIndex + 1} / {images?.length || 1}
                </div>
                <button
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10  text-luxury-brown brown-color transition-colors p-2 bg-white/80 rounded-lg"
                  aria-label="Next image"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-serif text-luxury-brown font-semibold">
            {images && images[currentImageIndex]?.name || title}
          </h3>

          <div className="flex items-center gap-3">
            {scale > 1 && (
              <button
                onClick={handleResetZoom}
                className="px-3 py-1.5 text-xs sm:text-sm text-luxury-brown bg-white/80 hover:bg-white border border-gray-200 rounded-lg transition-colors"
              >
                Reset Zoom
              </button>
            )}
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-luxury-brown transition-colors p-2 hover:bg-white/80 rounded-lg"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Image Container with Zoom */}
        <div 
          className="flex-1 overflow-hidden relative bg-gray-100"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
        >
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out',
              cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
            }}
          >
            <img
              ref={imageRef}
              src={images && images[currentImageIndex]?.src}
              alt={images && images[currentImageIndex]?.name || title}
              className="max-w-full max-h-full object-contain select-none"
              draggable={false}
              onError={(e) => {
                e.target.src = 'https://api-in.renaatus.com/api/images/9f9273ac-239f-4292-b13b-1cc4bc8a9cf5';
              }}
            />
          </div>

          {/* Zoom Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg border border-gray-200">
            <button
              onClick={() => setScale(Math.min(scale + 0.25, 3))}
              className="w-8 h-8 flex items-center justify-center text-luxury-brown hover:bg-luxury-gold/20 rounded transition-colors"
              aria-label="Zoom in"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
            <div className="text-xs text-center text-gray-600 px-2">
              {Math.round(scale * 100)}%
            </div>
            <button
              onClick={() => setScale(Math.max(scale - 0.25, 0.5))}
              className="w-8 h-8 flex items-center justify-center text-luxury-brown hover:bg-luxury-gold/20 rounded transition-colors"
              aria-label="Zoom out"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Thumbnail Gallery */}
        {images && images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg border border-gray-200">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => selectImage(index)}
                className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                  currentImageIndex === index
                    ? 'border-luxury-gold scale-110'
                    : 'border-gray-300 hover:border-luxury-brown'
                }`}
                aria-label={`View ${img.name}`}
              >
                <img
                  src={img.src}
                  alt={img.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://api-in.renaatus.com/api/images/9f9273ac-239f-4292-b13b-1cc4bc8a9cf5';
                  }}
                />
              </button>
            ))}
          </div>
        )}

        {/* Instructions */}
        <div className="p-3 sm:p-4 bg-gray-50/50 border-t border-gray-200/50">
          <p className="text-xs sm:text-sm text-gray-600 text-center">
            {scale > 1 ? (
              <>Drag to pan • Scroll or use buttons to zoom • Click outside or close button to exit</>
            ) : (
              <>Scroll or pinch to zoom • Click outside or close button to exit</>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FloorPlanPopup;

