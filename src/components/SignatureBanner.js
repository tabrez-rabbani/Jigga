"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function SignatureBanner() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of carousel images
  const carouselImages = [
    '/img/carasole/about_img3.jpg',
    '/img/carasole/img93.jpg',
    '/img/carasole/img13.jpg',
    '/img/carasole/img4.jpg',
    '/img/carasole/img3.jpg',
    '/img/carasole/img15.jpg',
    '/img/carasole/img16.jpg',
    '/img/carasole/img19.jpg',
    '/img/carasole/img17.jpg',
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
      {/* Full-width carousel */}
      <div className="max-w-[95%] mx-auto mt-4 px-2">
        {/* Image carousel */}
        <div className="flex flex-col items-center w-full">
          <div className="relative w-full h-auto aspect-[4/3] md:h-[550px] lg:h-[650px] rounded-xl shadow-lg overflow-hidden bg-[#FFF8E1]">
            {carouselImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full flex items-center justify-center p-0 transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                <Image
                  src={image}
                  alt={`Signature Food Item ${index + 1}`}
                  width={1200}
                  height={900}
                  quality={75}
                  sizes="(max-width: 768px) 95vw, (max-width: 1200px) 90vw, 85vw"
                  className="max-w-full max-h-full object-contain"
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFdQIwcIB0NAAAAABJRU5ErkJggg=="
                />
              </div>
            ))}
            {/* Carousel indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentImageIndex
                    ? 'bg-white scale-125 shadow-lg'
                    : 'bg-white/50 hover:bg-white/75'
                    }`}
                />
              ))}
            </div>
          </div>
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
        <div className="w-full flex flex-col md:flex-row gap-4 py-2 px-4">
          <div className="w-full md:w-1/2">
            <Image
              src="/img/menu/menuimg3.png"
              alt="Menu Banner 3"
              width={800}
              height={400}
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              loading="lazy"
              className="w-full h-auto object-contain rounded-xl shadow"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFdQIwcIB0NAAAAABJRU5ErkJggg=="
            />
          </div>
          <div className="w-full md:w-1/2">
            <Image
              src="/img/menu/menuimg2.png"
              alt="Menu Banner 2"
              width={800}
              height={400}
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              loading="lazy"
              className="w-full h-auto object-contain rounded-xl shadow"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFdQIwcIB0NAAAAABJRU5ErkJggg=="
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