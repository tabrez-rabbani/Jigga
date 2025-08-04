"use client";

import Image from 'next/image';
import { useState } from 'react';
import { submitFranchiseApplication } from '../utils/api';

export default function ApplyForFranchise() {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    city: '',
    email: '',
    area: '',
    message: '',
    budget: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!form.mobile.trim()) newErrors.mobile = 'Mobile number is required';
    else if (!/^[0-9]{10}$/.test(form.mobile)) newErrors.mobile = 'Enter a valid 10-digit mobile number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const data = await submitFranchiseApplication(form);

      if (data.success) {
        alert('Application submitted successfully! We will contact you soon.');
        setForm({ fullName: '', mobile: '', city: '', email: '', area: '', message: '', budget: '' });
      } else {
        alert(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert(error.message || 'Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="min-h-screen flex flex-col md:flex-row items-stretch justify-center bg-gradient-to-br from-white to-[#f8f8f8] py-10 px-2 sm:px-6 lg:px-12">
        {/* Left: Image */}
        <div className="md:w-1/2 flex items-center justify-center mb-8 md:mb-0 md:mr-8">
          <div className="w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-[#e6e6e6] bg-white flex items-center justify-center mt-24">
            <Image
              src="/img/Jigga-Franchise-in-India.jpg"
              alt="Jigga Franchise in India"
              width={1000}
              height={700}
              className="object-contain w-full h-full max-h-[520px] md:max-h-[600px]"
              priority
            />
          </div>
        </div>
        {/* Right: Form */}
        <div className="md:w-1/2 w-full max-w-xl mx-auto bg-white/90 rounded-2xl shadow-2xl border border-[#e6e6e6] mt-4 md:mt-28 p-2 sm:p-3 flex flex-col">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a2342] mb-2 text-center">Apply for Franchise</h2>
          <form className="space-y-2" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">Full Name*</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-1.5 rounded-lg border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 placeholder-gray-400 text-base transition-all`}
                placeholder="Enter your full name"
                required
              />
              {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">Mobile Number*</label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                className={`w-full px-4 py-1.5 rounded-lg border ${errors.mobile ? 'border-red-500' : 'border-gray-300'} focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 placeholder-gray-400 text-base transition-all`}
                placeholder="Enter 10-digit mobile number"
                required
              />
              {errors.mobile && <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full px-3 py-1 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 placeholder-gray-400 text-base transition-all"
                placeholder="Enter your city (optional)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-3 py-1 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 placeholder-gray-400 text-base transition-all"
                placeholder="Enter your email (optional)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">Area/Location</label>
              <input
                type="text"
                name="area"
                value={form.area}
                onChange={handleChange}
                className="w-full px-3 py-1 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 placeholder-gray-400 text-base transition-all"
                placeholder="Area where you want to open outlet (optional)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className="w-full px-3 py-1 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 placeholder-gray-400 text-base transition-all min-h-[40px]"
                placeholder="Message (optional)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0a2342] mb-1">Budget</label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="w-full px-4 py-1.5 rounded-lg border border-gray-300 focus:border-[#0a2342] focus:ring-1 focus:ring-[#0a2342] bg-gray-50 text-gray-800 text-base transition-all"
              >
                <option value="">Select Budget (optional)</option>
                <option value="<10L">Below 10 Lakhs</option>
                <option value="10-20L">10-20 Lakhs</option>
                <option value="20-30L">20-30 Lakhs</option>
                <option value=">30L">30 Lakhs+</option>
              </select>
            </div>
            <div className="pt-0">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-5 py-1.5 bg-[#0a2342] hover:bg-[#0a2342]/90 text-white font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#ffc72c] focus:ring-offset-2 disabled:opacity-70 shadow-md text-base flex items-center justify-center"
              >
                {isSubmitting ? 'Submitting...' : 'Apply Now'}
              </button>
            </div>
          </form>
        </div>
      </section>
      {/* Why We Rock Section */}
      <section className="w-full max-w-6xl mx-auto px-2 sm:px-6 lg:px-8 mt-10 mb-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-x-20 items-start justify-center">
          {/* Left: Heading, paragraph, image */}
          <div className="flex-1 min-w-[320px] max-w-xl flex flex-col items-center sm:items-start text-center sm:text-left px-2 sm:px-0">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#522c1b] mb-3 sm:mb-4">How We Beat!</h2>
            <p className="text-base md:text-lg text-[#222] mb-4 sm:mb-6">
              So, Take the first step and become a part of the ever-growing Jigga Dabeli & Pizza Cafe family! Our vision is to deliver a unique blend of authentic Indian street food and gourmet pizzas to every corner of India. With <span className="font-bold">50K+ Happy Customers, 25+ Franchise Outlets, 10+ Years of Experience</span>, and a menu loved by all ages, we have achieved incredible milestones. Join us and experience the taste, trust, and tradition that sets us apart!
            </p>
            <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-[#e6e6e6] bg-white mb-4 sm:mb-0">
              <Image 
                src="/img/about_img2.png" 
                alt="Jigga Team" 
                width={800} 
                height={340} 
                className="object-cover w-full h-full min-h-[180px] max-h-[260px] sm:min-h-[220px] sm:max-h-[340px]"
                loading="lazy"
                quality={75}
              />
            </div>
          </div>
          {/* Right: 2x2 grid of cards */}
          <div className="flex-1 min-w-[320px] grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-[#ffc72c]/20 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#ffc72c]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="2" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" /></svg>
              </div>
              <div className="font-bold text-lg mb-2">Target Audience</div>
              <div className="text-sm text-[#222]">We attract foodies, families, and young professionals who crave authentic taste and a premium cafe experience. Our outlets are a hub for all age groups!</div>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-[#ffc72c]/20 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#ffc72c]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M16 8a6 6 0 11-12 0 6 6 0 0112 0z" /><path d="M2 20h20M12 14v6" /></svg>
              </div>
              <div className="font-bold text-lg mb-2">Prominence</div>
              <div className="text-sm text-[#222]">Featured in major food blogs and media, Jigga Dabeli is recognized for its quality, innovation, and customer love—no outside investment, just pure passion!</div>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-[#ffc72c]/20 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#ffc72c]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M5 13l4 4L19 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div className="font-bold text-lg mb-2">Fresh Concept</div>
              <div className="text-sm text-[#222]">Our fusion of Dabeli, Pizza, and street food in a cafe setting is a new concept that focuses on taste, health, and a memorable experience for every guest.</div>
            </div>
            {/* Card 4 */}
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-[#ffc72c]/20 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#ffc72c]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 17.75L18.2 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.44 4.73L5.8 21z" /></svg>
              </div>
              <div className="font-bold text-lg mb-2">Brand Value</div>
              <div className="text-sm text-[#222]">Jigga Dabeli & Pizza Cafe is a brand that resonates with youth and families alike, with a vision to expand across India and beyond. Join our success story!</div>
            </div>
          </div>
        </div>
      </section>
      {/* Required To Start Section */}
      <section className="w-full py-4 bg-white">
        <div className="max-w-full mx-auto px-2">
          <div className="w-full flex flex-col md:flex-row gap-3 mb-6">
            <div className="w-full md:w-1/2">
              <Image
                src="/img/required_to_start.png"
                alt="Required to Start"
                width={900}
                height={450}
                className="w-full h-auto object-contain rounded-lg shadow-lg"
                priority
              />
            </div>
            <div className="w-full md:w-1/2">
              <Image
                src="/img/what_do_you_get.png"
                alt="What Do You Get"
                width={900}
                height={450}
                className="w-full h-auto object-contain rounded-lg shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
        <div className="max-w-full mx-auto px-2 mb-6">
          <div className="w-full flex flex-col lg:flex-row gap-3">
            <div className="w-full lg:w-1/2">
              <Image
                src="/img/support.png"
                alt="Support"
                width={1200}
                height={400}
                className="w-full h-auto max-h-190 object-cover"
                priority
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Timeline</h2>
              <Image
                src="/img/timeline.png"
                alt="Timeline"
                width={1200}
                height={600}
                className="w-full h-auto object-contain rounded-lg shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 