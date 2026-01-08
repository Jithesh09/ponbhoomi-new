import React, { useState, useEffect, useRef } from 'react';

const DistanceCalculator = ({ isOpen, onClose }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [distance, setDistance] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  // Project location coordinates (Kalapatti, Coimbatore)
  // Using more accurate coordinates for Kalapatti area
  const projectLocation = {
    lat: 11.0167,
    lng: 77.0067,
    address: 'Kalapatti, Coimbatore, Tamil Nadu',
  };

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Reset state when popup closes
  useEffect(() => {
    if (!isOpen) {
      setUserLocation(null);
      setDistance(null);
      setError(null);
    }
  }, [isOpen]);

  // Calculate distance using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in kilometers
    return distance;
  };

  const getCurrentLocation = () => {
    setIsLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser. Please use a modern browser or manually enter your location.');
      setIsLoading(false);
      return;
    }

    // First try with high accuracy
    navigator.geolocation.getCurrentPosition(
      (position) => {
        try {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          
          // Validate coordinates
          if (isNaN(userLat) || isNaN(userLng) || userLat === 0 || userLng === 0) {
            setError('Invalid location data received. Please try again.');
            setIsLoading(false);
            return;
          }
          
          setUserLocation({ lat: userLat, lng: userLng });
          
          const calculatedDistance = calculateDistance(
            userLat,
            userLng,
            projectLocation.lat,
            projectLocation.lng
          );
          
          setDistance(calculatedDistance);
          setIsLoading(false);
        } catch (err) {
          console.error('Error processing location:', err);
          setError('Error processing location data. Please try again.');
          setIsLoading(false);
        }
      },
      (error) => {
        // If high accuracy fails, try with lower accuracy
        navigator.geolocation.getCurrentPosition(
          (position) => {
            try {
              const userLat = position.coords.latitude;
              const userLng = position.coords.longitude;
              
              if (isNaN(userLat) || isNaN(userLng) || userLat === 0 || userLng === 0) {
                setError('Invalid location data received. Please try again.');
                setIsLoading(false);
                return;
              }
              
              setUserLocation({ lat: userLat, lng: userLng });
              
              const calculatedDistance = calculateDistance(
                userLat,
                userLng,
                projectLocation.lat,
                projectLocation.lng
              );
              
              setDistance(calculatedDistance);
              setIsLoading(false);
            } catch (err) {
              console.error('Error processing location:', err);
              setError('Error processing location data. Please try again.');
              setIsLoading(false);
            }
          },
          (retryError) => {
            setIsLoading(false);
            let errorMessage = 'Unable to get your location. ';
            
            switch (retryError.code) {
              case retryError.PERMISSION_DENIED:
                errorMessage += 'Please enable location permissions in your browser settings and try again.';
                break;
              case retryError.POSITION_UNAVAILABLE:
                errorMessage += 'Your location could not be determined. This may be due to:\n• Location services being disabled on your device\n• Poor GPS/WiFi signal\n• Browser location settings\n\nPlease check your device and browser settings, then try again.';
                break;
              case retryError.TIMEOUT:
                errorMessage += 'Location request timed out. Please check your internet connection and try again.';
                break;
              default:
                errorMessage += 'Location service unavailable. Please ensure:\n• Location services are enabled on your device\n• Your browser has location permission\n• You have a stable internet connection\n\nThen try again.';
                break;
            }
            
            setError(errorMessage);
          },
          {
            enableHighAccuracy: false,
            timeout: 15000,
            maximumAge: 300000, // Accept cached location up to 5 minutes old
          }
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const formatDistance = (km) => {
    if (km < 1) {
      return `${Math.round(km * 1000)} meters`;
    } else if (km < 10) {
      return `${km.toFixed(2)} km`;
    } else {
      return `${Math.round(km)} km`;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div
        ref={containerRef}
        className="relative backdrop-blur-xl bg-white/95 border border-white/50 rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 transform transition-all duration-300"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-luxury-brown transition-colors"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-serif text-luxury-brown mb-2">
            Distance Calculator
          </h2>
          <p className="text-sm text-gray-600">
            Find out how far you are from Renaatus Varam
          </p>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {!userLocation && !distance && !error && (
            <div className="text-center py-4">
              <div className="mb-4">
                <svg className="w-16 h-16 mx-auto brown-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-gray-700 mb-4">
                Click the button below to get your current location and calculate the distance to Renaatus Varam.
              </p>
              <button
                onClick={getCurrentLocation}
                disabled={isLoading}
                className="w-full px-6 py-3 bg-gradient-to-r from-luxury-brown to-luxury-gold text-white text-sm font-semibold uppercase tracking-wide rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Getting Location...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Get My Location
                  </>
                )}
              </button>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <p className="text-red-800 text-sm font-semibold mb-2">Unable to Get Location</p>
                  <div className="text-red-700 text-sm mb-4 whitespace-pre-line leading-relaxed">{error}</div>
                  <div className="space-y-2">
                    <button
                      onClick={getCurrentLocation}
                      className="w-full px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Try Again
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${projectLocation.lat},${projectLocation.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors text-center"
                    >
                      View Project on Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success - Distance Display */}
          {distance !== null && userLocation && (
            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-luxury-gold/10 to-luxury-brown/10 border-2 border-luxury-gold/30 rounded-xl text-center">
                <div className="mb-3">
                  <svg className="w-12 h-12 mx-auto brown-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-luxury-brown mb-2">
                  {formatDistance(distance)}
                </div>
                <p className="text-gray-700 text-sm">
                  from your current location
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 brown-color flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 mb-1">Project Location</p>
                    <p className="text-sm text-gray-700 font-medium">Kalapatti, Coimbatore</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 brown-color flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 mb-1">Your Location</p>
                    <p className="text-sm text-gray-700 font-medium">
                      {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={`https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${projectLocation.lat},${projectLocation.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-3 bg-gradient-to-r from-luxury-brown to-luxury-gold text-white text-sm font-semibold uppercase tracking-wide rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Get Directions
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DistanceCalculator;

