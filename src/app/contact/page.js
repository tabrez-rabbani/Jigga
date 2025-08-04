"use client";

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { submitContactForm } from '../../utils/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    contactNumber: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitContactForm(formData);

      if (response.success) {
        alert(response.message || 'Message sent successfully! We will get back to you soon.');
        setFormData({ name: '', contactNumber: '', email: '', message: '' });
      } else {
        alert(response.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-[#f8f8f8] pt-20 sm:pt-24">
      {/* Hero Section */}
      <div className="relative py-12 sm:py-16 md:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,199,44,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(10,35,66,0.03),transparent_50%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#0a2342] mb-4"
            >
              Let&#39;s Talk
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#1d3557] mb-2"
            >
              We&#39;re Here
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-[#0a2342]/70 max-w-2xl mx-auto"
            >
              Ready to start your franchise journey? Get in touch with us today!
            </motion.p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Left Side - Location & Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Our Location */}
            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 border border-[#e6e6e6]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a2342] mb-3">Our Location</h2>
              <p className="text-[#0a2342]/70 mb-4 sm:mb-6">We May Be Just A Click Away - Find nearest Outlet</p>

              <button className="w-full bg-[#ffc72c] hover:bg-[#e6b325] text-[#0a2342] font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg mb-4 sm:mb-6">
                Find Nearest Outlet
              </button>

              {/* Google Maps Embed */}
              <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden shadow-lg border border-[#e6e6e6]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3782.3374599693334!2d73.94375227519257!3d18.558818782542165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDMzJzMxLjgiTiA3M8KwNTYnNDYuOCJF!5e0!3m2!1sen!2sin!4v1754302508128!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Jigga Dabeli Location"
                ></iframe>
              </div>
            </div>

            {/* Get In Touch */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-[#e6e6e6]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a2342] mb-6">Get In Touch</h2>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ffc72c]/20 flex items-center justify-center">
                    <FaPhone className="text-[#ffc72c] text-lg" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a2342]">Phone</p>
                    <p className="text-[#0a2342]/70">7982358488</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ffc72c]/20 flex items-center justify-center">
                    <FaEnvelope className="text-[#ffc72c] text-lg" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a2342]">Email</p>
                    <p className="text-[#0a2342]/70">Jiggadabeli@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ffc72c]/20 flex items-center justify-center">
                    <FaMapMarkerAlt className="text-[#ffc72c] text-lg" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a2342]">Head Office</p>
                    <p className="text-[#0a2342]/70">Pune, Maharashtra</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ffc72c]/20 flex items-center justify-center">
                    <FaClock className="text-[#ffc72c] text-lg" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a2342]">Business Hours</p>
                    <p className="text-[#0a2342]/70">Mon-Sun: 9 AM - 10 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl px-3 sm:px-6 py-6 sm:py-8 border border-[#e6e6e6]"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a2342] mb-3">Touch Base With Us!</h2>
            <p className="text-[#0a2342]/70 mb-8">For all enquiries, Please email us using form below!</p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-[#0a2342] mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-2 focus:ring-[#0a2342]/20 bg-gray-50 text-gray-800 placeholder-gray-400 transition-all"
                  placeholder="Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a2342] mb-2">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-2 focus:ring-[#0a2342]/20 bg-gray-50 text-gray-800 placeholder-gray-400 transition-all"
                  placeholder="Contact Number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a2342] mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-2 focus:ring-[#0a2342]/20 bg-gray-50 text-gray-800 placeholder-gray-400 transition-all"
                    placeholder="Email"
                  />
                  <FaEnvelope className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a2342] mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-2 focus:ring-[#0a2342]/20 bg-gray-50 text-gray-800 placeholder-gray-400 transition-all resize-none"
                  placeholder="Message"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0a2342] hover:bg-[#0a2342]/90 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send'}
              </button>
            </form>

            {/* Franchise Consultation Section */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-center text-[#0a2342] font-bold text-lg mb-6">
                Request A Franchise Consultation
              </p>
              <Link href="/franchiseapply">
                <button className="w-full bg-[#ffc72c] hover:bg-[#e6b325] text-[#0a2342] font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg mt-4">
                  Apply for Franchise
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
