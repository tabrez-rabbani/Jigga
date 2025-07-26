"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function SignatureBanner() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of carousel images
  const carouselImages = [
    '/img/img54.jpg',
    '/img/img56.jpg',
    '/img/img58.jpg',
    '/img/img74.jpg',
    '/img/img76.jpg',
    '/img/img77.jpg',
    '/img/img78.jpg',
    '/img/img79.jpg',
    '/img/img80.jpg',
    '/img/img81.jpg',
    '/img/img82.jpg'
  ];

  // Auto-advance carousel every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <div className="w-full">
      {/* Signature Banner Image */}
      <h2 className="w-full text-center mt-12 mb-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a2342] drop-shadow-lg">
        Signature Food Items
      </h2>
      {/* Two images below signature banner */}
      <div className="max-w-6xl mx-auto mt-8 flex flex-col md:flex-row gap-6 md:gap-8 px-2">
        {/* Left image carousel + name */}
        <div className="flex flex-col items-center w-full md:w-2/3">
          <div className="relative w-full h-[400px] md:h-[500px] rounded-xl shadow overflow-hidden bg-white">
            {carouselImages.map((image, index) => (
              <Image
                key={index}
                src={image}
                alt={`Dabeli Signature ${index + 1}`}
                width={1200}
                height={700}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
              />
            ))}
            {/* Carousel indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentImageIndex
                    ? 'bg-white scale-125'
                    : 'bg-white/50 hover:bg-white/75'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Right image + name */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <Image
            src="/img/img92.jpg"
            alt="Mango Mastani"
            width={600}
            height={700}
            className="w-full h-auto rounded-xl shadow object-cover"
          />
          <span className="block font-semibold text-xl sm:text-2xl md:text-3xl text-black/80 drop-shadow text-center mt-2" style={{ textShadow: '0 2px 8px #0004', letterSpacing: '0.5px' }}>
            Mango mastani
          </span>
        </div>
      </div>
      {/* Bottom slim card with Jigga Dabeli text */}
      <div className="max-w-6xl w-full mx-auto mt-8 mb-6 px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-5 shadow-md sm:shadow-lg bg-gradient-to-r from-white via-[#fff8e1] to-[#fffbe7] border border-[#ffe082] flex flex-col items-center">
        <div className="text-sm xs:text-base sm:text-lg md:text-xl font-medium text-[#0a2342] text-center space-y-0.5 leading-tight">
          <div>Jigga Dabeli – A spicy-sweet explosion wrapped in buttery pav!</div>
          <div>One bite of Jigga Dabeli, and you&apos;re hooked for life!</div>
          <div>Street-style soul, signature Jigga flavor – this isn&apos;t just Dabeli, it&apos;s an emotion!&quot;</div>
        </div>
      </div>
      {/* Menu Banner Images at the bottom */}
      <div className="mt-12 sm:mt-16 lg:mt-20">
        {/* Custom Menu Banner Design */}
        <div className="w-full bg-white py-8 px-4 mb-8 relative overflow-hidden rounded-lg shadow-lg border border-gray-200">
          {/* Background doodles */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-8 h-8 border-2 border-[#ffc72c] rounded-full"></div>
            <div className="absolute top-8 right-8 w-6 h-6 border-2 border-[#ffc72c] transform rotate-45"></div>
            <div className="absolute bottom-4 left-1/4 w-4 h-4 border-2 border-[#ffc72c] rounded-full"></div>
            <div className="absolute bottom-8 right-1/4 w-5 h-5 border-2 border-[#ffc72c] transform rotate-45"></div>
          </div>

          {/* Top Section */}
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            {/* Our Menu Badge */}
            <a
              href="/menu"
              className="group relative overflow-hidden rounded-xl bg-[#0a2342] px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-xl hover:bg-[#05152a] transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10">Our Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ffc72c]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>

            {/* Wide variety badge */}
            <div className="relative bg-white border-2 border-gray-300 px-8 py-4 shadow-lg">
              <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-8 border-l-2 border-t-2 border-b-2 border-green-700"></div>
              <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-8 border-r-2 border-t-2 border-b-2 border-green-700"></div>
              <h3 className="text-xl md:text-2xl font-bold text-black">Wide variety under one roof</h3>
            </div>
          </div>

          {/* Bottom Section - 3 Stats Cards */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-2">
            {/* Indian Street Food Card */}
            <div className="relative bg-white border-2 border-dashed border-gray-400 px-6 py-4 shadow-md">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              </div>
              <div className="text-center pt-2">
                <h4 className="text-lg md:text-xl font-bold text-black">Indian<br />Street Food</h4>
                <div className="w-full h-0.5 bg-yellow-400 mt-2"></div>
              </div>
            </div>

            {/* Pizza & Burger Card */}
            <div className="relative bg-white border-2 border-dashed border-gray-400 px-6 py-4 shadow-md">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              </div>
              <div className="text-center pt-2">
                <h4 className="text-lg md:text-xl font-bold text-black">Pizza & burger<br />Fastfood flavours</h4>
                <div className="w-full h-0.5 bg-yellow-400 mt-2"></div>
              </div>
            </div>

            {/* Udupi Food Card */}
            <div className="relative bg-white border-2 border-dashed border-gray-400 px-6 py-4 shadow-md">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              </div>
              <div className="text-center pt-2">
                <h4 className="text-lg md:text-xl font-bold text-black">UDUPI<br />Food</h4>
                <div className="w-full h-0.5 bg-yellow-400 mt-2"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-4 py-2 px-4">
          <div className="w-full md:w-1/2">
            <Image
              src="/img/menu/menuimg3.png"
              alt="Menu Banner 3"
              width={800}
              height={400}
              className="w-full h-auto object-contain rounded-xl shadow"
            />
          </div>
          <div className="w-full md:w-1/2">
            <Image
              src="/img/menu/menuimg2.png"
              alt="Menu Banner 2"
              width={800}
              height={400}
              className="w-full h-auto object-contain rounded-xl shadow"
            />
          </div>
        </div>
        {/* View Menu Button */}
        <div className="w-full flex justify-center mt-8 mb-6">
          <a
            href="/menu"
            className="group relative overflow-hidden rounded-xl bg-[#0a2342] px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-xl hover:bg-[#05152a] transition-all duration-300 transform hover:scale-105"
          >
            <span className="relative z-10">View Menu</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ffc72c]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>
      </div>
    </div>
  );
} 