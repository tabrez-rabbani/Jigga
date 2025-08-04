'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone } from 'lucide-react';
import { submitCallbackRequest } from '../utils/api';

export default function CallbackFormModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    city: '',
    email: '',
    bestTime: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to the new Next.js backend
      const data = await submitCallbackRequest(formData);

      if (data.success) {
        // Reset form after successful submission
        setFormData({
          fullName: '',
          mobile: '',
          city: '',
          email: '',
          bestTime: ''
        });

        // Show success message and close modal
        alert(data.message || 'Callback request submitted successfully! We will contact you within 24 hours.');
        onClose();
      } else {
        setErrors({ form: data.message || 'Failed to submit request. Please try again.' });
      }

    } catch (error) {
      console.error('Error submitting callback request:', error);
      setErrors({ form: error.message || 'Network error. Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle click outside to close
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md bg-white rounded-lg shadow-2xl pointer-events-auto mt-8 sm:mt-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#0a2342] p-4 pt-8 sm:pt-4 rounded-t-lg text-white relative">
              <button
                onClick={onClose}
                className="absolute top-2 right-2 sm:top-3 sm:right-3 text-white hover:text-[#ffc72c] focus:outline-none transition-colors duration-200 p-1"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <h2 className="text-lg sm:text-xl font-bold tracking-tight flex items-center mt-1 sm:mt-0">
                <Phone className="mr-2 text-[#ffc72c]" size={20} />
                <span className="text-[#ffc72c]">Request a Callback</span>
                <div className="h-1.5 w-1.5 rounded-full bg-[#ffc72c] animate-pulse ml-2"></div>
              </h2>
              <p className="text-xs sm:text-sm opacity-90 mt-1">
                Fill out the form below and we&#39;ll call you back within 24 hours.
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-4 border-t-4 border-[#ffc72c]">
              {errors.form && (
                <div className="mb-3 p-2 bg-red-50 text-red-700 rounded-md text-sm">
                  {errors.form}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-[#0a2342] mb-1">
                    Full Name*
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-3 py-2 bg-gray-50 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] focus:bg-white transition-all duration-200 outline-none rounded-md text-gray-800 placeholder-gray-400 text-sm`}
                    required
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-[#0a2342] mb-1">
                    Mobile Number*
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    className={`w-full px-3 py-2 bg-gray-50 border ${errors.mobile ? 'border-red-500' : 'border-gray-300'} focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] focus:bg-white transition-all duration-200 outline-none rounded-md text-gray-800 placeholder-gray-400 text-sm`}
                    required
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
                  )}
                </div>

                {/* City (optional) */}
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-[#0a2342] mb-1">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city (optional)"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] focus:bg-white transition-all duration-200 outline-none rounded-md text-gray-800 placeholder-gray-400 text-sm"
                  />
                </div>

                {/* Email (optional) */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#0a2342] mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email (optional)"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] focus:bg-white transition-all duration-200 outline-none rounded-md text-gray-800 placeholder-gray-400 text-sm"
                  />
                </div>

                {/* Best Time to Call (optional) */}
                <div>
                  <label htmlFor="bestTime" className="block text-sm font-medium text-[#0a2342] mb-1">
                    Best Time to Call
                  </label>
                  <select
                    id="bestTime"
                    name="bestTime"
                    value={formData.bestTime}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] focus:bg-white transition-all duration-200 outline-none rounded-md text-gray-800 text-sm"
                  >
                    <option value="" className="text-gray-500">Select</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-[#0a2342] hover:bg-[#0a2342]/90 text-white font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#ffc72c] focus:ring-offset-2 disabled:opacity-70 shadow-md text-sm flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Phone className="mr-2" size={16} />
                        Request Callback
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}