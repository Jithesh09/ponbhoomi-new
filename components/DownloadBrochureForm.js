import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { toast } from "react-toastify";

const DownloadBrochureForm = ({ isOpen, onClose, onSuccess }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    bhkType: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({ name: "", mobile: "", bhkType: "", form: "" });
  const formRef = useRef(null);
  const autoCloseTimerRef = useRef(null);
  const userInteractedRef = useRef(false);

  // Auto-close after 8 seconds if user hasn't interacted
  useEffect(() => {
    // if (isOpen && !userInteractedRef.current) {
    //   autoCloseTimerRef.current = setTimeout(() => {
    //     if (!userInteractedRef.current) {
    //       onClose();
    //     }
    //   }, 8000);
    // }

    return () => {
      if (autoCloseTimerRef.current) {
        clearTimeout(autoCloseTimerRef.current);
      }
    };
  }, [isOpen, onClose]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isOpen &&
        formRef.current &&
        !formRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Reset form when closed
  useEffect(() => {
    if (!isOpen) {
      setFormData({ name: "", mobile: "", bhkType: "" });
      userInteractedRef.current = false;
    }
  }, [isOpen]);

  const handleChange = (e) => {
    userInteractedRef.current = true;
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current);
    }
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear field error when user edits
    setErrors((prev) => ({ ...prev, [e.target.name]: "", form: "" }));
  };

  const validate = () => {
    const nextErrors = { name: "", mobile: "", bhkType: "", form: "" };

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name";
    }

    const cleanedMobile = formData.mobile.replace(/[^\d+]/g, "");
    if (!cleanedMobile) {
      nextErrors.mobile = "Mobile number is required";
    } else if (cleanedMobile.length < 7 || cleanedMobile.length > 15) {
      nextErrors.mobile = "Enter a valid mobile number";
    }

    if (!formData.bhkType) {
      nextErrors.bhkType = "Select a configuration";
    }

    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.mobile && !nextErrors.bhkType;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    userInteractedRef.current = true;

    const isValid = validate();
    if (!isValid) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://renaatusvaram.com/sendmail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // const data = await response.json();
      const data = await response.text(); // API returns plain text

      if (!response.ok || !data.includes("successfully")) {
        // throw new Error(data?.error || "Submission failed");
        throw new Error("Submission failed");
      }

      // toast.success("Thank you! Your form has been submitted successfully.");
      toast.success('Submitted successfully ✅');
      
      // Call the onSuccess callback
      if (onSuccess) {
        onSuccess();
      }

      // Navigate to thank you page after delay
      setTimeout(() => {
        router.push("/thankyou");
      }, 2000); // wait for toast
    } catch (err) {
      console.error("Submit error", err);
      setErrors((prev) => ({
        ...prev,
        form: "Submission failed. Please try again.",
      }));
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        // ref={formRef}
        className="relative backdrop-blur-xl bg-white/95 border border-white/50 rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 transform transition-all duration-300"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-luxury-brown transition-colors"
          aria-label="Close"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-serif text-luxury-brown mb-2">
            Download Brochure
          </h2>
          <p className="text-sm text-gray-600">
            Get detailed information about Renaatus Varam
          </p>
          {errors.form && (
            <p className="mt-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {errors.form}
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-luxury-brown mb-2"
            >
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              // required
              disabled={isSubmitting}
              maxLength={50}
              className={`w-full border-2 bg-white/80 backdrop-blur-sm rounded-lg px-4 py-3 text-luxury-brown placeholder:text-gray-400 text-sm focus:outline-none focus:ring-0 outline-none disabled:opacity-50 transition-colors ${
                errors.name ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-luxury-gold"
              }`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label
              htmlFor="mobile"
              className="block text-sm font-medium text-luxury-brown mb-2"
            >
              Mobile *
            </label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              // required
              disabled={isSubmitting}
              maxLength={10}
              className={`w-full border-2 bg-white/80 backdrop-blur-sm rounded-lg px-4 py-3 text-luxury-brown placeholder:text-gray-400 text-sm focus:outline-none focus:ring-0 outline-none disabled:opacity-50 transition-colors ${
                errors.mobile ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-luxury-gold"
              }`}
              placeholder="Enter your mobile number"
            />
            {errors.mobile && (
              <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
            )}
          </div>

          {/* BHK Type Selection */}
          <div>
            <label
              htmlFor="bhkType"
              className="block text-sm font-medium text-luxury-brown mb-2"
            >
              Select Configuration *
            </label>
            <select
              id="bhkType"
              name="bhkType"
              value={formData.bhkType}
              onChange={handleChange}
              // required
              disabled={isSubmitting}
              className={`w-full border-2 bg-white/80 backdrop-blur-sm rounded-lg px-4 py-3 text-luxury-brown text-sm focus:outline-none focus:ring-0 outline-none disabled:opacity-50 transition-colors ${
                errors.bhkType ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-luxury-gold"
              }`}
            >
              <option value="" disabled>
                Select 2BHK or 3BHK
              </option>
              <option value="2BHK">2 BHK Grande - 1139 sqft</option>
              <option value="3BHK">2 BHK Lite - 1169 sqft</option>
              <option value="2BHK">3 BHK Grande - 1407 sqft</option>
              <option value="3BHK">3 BHK Lite - 1282 sqft</option>
              <option value="duplex">Duplex Customisation</option>
            </select>
            {errors.bhkType && (
              <p className="mt-1 text-xs text-red-600">{errors.bhkType}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-gradient-to-r from-luxury-brown to-luxury-gold text-white text-sm font-semibold uppercase tracking-wide rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Submitting..." : "Submit Now"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DownloadBrochureForm;
