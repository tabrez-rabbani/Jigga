'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef } from 'react';

export default function GalleryPage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const touchStartX = useRef(null);
    const touchEndX = useRef(null);

    const images = [
        { src: "/img/img78.jpg", alt: "Gallery 1" },
        { src: "/img/img92.jpg", alt: "Gallery 2" },
        { src: "/img/img80.jpg", alt: "Gallery 3" }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
    };

    // Touch handlers for swipe
    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        if (!touchStartX.current || !touchEndX.current) return;

        const distance = touchStartX.current - touchEndX.current;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;

        if (isLeftSwipe) {
            nextSlide();
        }
        if (isRightSwipe) {
            prevSlide();
        }
    };

    return (
        <div className="relative min-h-screen bg-white overflow-hidden pt-20 sm:pt-24">
            {/* Subtle Background Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(10,35,66,0.04),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,199,44,0.05),transparent_60%)]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
                {/* Left: Heading & Button */}
                <div className="flex-1 min-w-[300px] max-w-xl py-5 lg:py-0 flex flex-col justify-center">
                    <div className="mb-4 text-xs font-semibold text-[#0a2342]/60 tracking-widest uppercase">Jigga Dabeli & Pizza CAfe</div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0a2342] leading-tight mb-6">
                        <span className="bg-gradient-to-r from-[#7b2ff2] via-[#0a2342] to-[#1d3557] bg-clip-text text-transparent">Jigga</span>
                        <br />
                        <span className="text-[#0a2342]">Photographes</span>
                    </h1>
                    <button
                        onClick={() => {
                            document.getElementById('gallery-section').scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        }}
                        className="inline-block mt-2 px-7 py-3 border-2 border-[#0a2342] text-[#0a2342] font-semibold rounded-xl text-base transition-all duration-200 hover:bg-[#0a2342] hover:text-white shadow-sm w-fit cursor-pointer"
                    >
                        VIEW MORE
                    </button>
                </div>

                {/* Mobile Touch Swipe Carousel - Clean Design */}
                <div className="flex-1 lg:hidden relative w-full max-w-sm mx-auto pt-2">
                    <div
                        className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer select-none"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <Image
                            src={images[currentSlide].src}
                            alt={images[currentSlide].alt}
                            fill
                            className="object-cover transition-all duration-300"
                            priority
                        />

                        {/* Subtle swipe hint overlay */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/20 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                            Swipe to navigate
                        </div>
                    </div>

                    {/* Clean Slide Indicators */}
                    <div className="flex justify-center mt-6 gap-3">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-[#0a2342] w-6' : 'bg-[#0a2342]/30'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Desktop Layout - Shows only on large screens */}
                <div className="hidden lg:flex flex-1 flex-row gap-6 max-w-4xl w-full items-start justify-center min-h-[600px] pt-16">
                    {/* Left Large Vertical Image */}
                    <div className="w-[350px] h-[580px] relative rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
                        <Image
                            src="/img/img78.jpg"
                            alt="Gallery 1"
                            fill
                            sizes="(max-width: 1024px) 100vw, 350px"
                            quality={85}
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Right Two Stacked Images */}
                    <div className="flex flex-col gap-6 w-[350px] flex-shrink-0">
                        <div className="w-full h-[340px] relative rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/img/img92.jpg"
                                alt="Gallery 2"
                                fill
                                sizes="(max-width: 1024px) 100vw, 350px"
                                quality={85}
                                loading="eager"
                                className="object-cover"
                            />
                        </div>
                        <div className="w-full h-[320px] relative rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/img/img80.jpg"
                                alt="Gallery 3"
                                fill
                                sizes="(max-width: 1024px) 100vw, 350px"
                                quality={85}
                                loading="eager"
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* New Gallery Section */}
            <div id="gallery-section" className="relative max-w-[98%] mx-auto px-2 sm:px-3 py-16 mt-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0a2342] mb-4">
                        Our Gallery
                    </h2>
                    <div className="w-24 h-1 bg-[#ffc72c] mx-auto mb-6"></div>
                    <p className="text-[#0a2342]/70 max-w-2xl mx-auto">
                        Explore our vibrant collection of delicious dishes and café ambiance
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                    {/* First row with new images */}
                    <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group bg-transparent p-0">
                        <div className="w-full" style={{ paddingBottom: '100%', position: 'relative' }}>
                            <Image
                                src="/img/gallery/img10.jpg"
                                alt="Gallery image 10"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                quality={80}
                                loading="lazy"
                                className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
                            <span className="text-white font-medium text-sm">Jigga Cafe Experience</span>
                        </div>
                    </div>
                    
                    <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group bg-transparent p-0">
                        <div className="w-full" style={{ paddingBottom: '100%', position: 'relative' }}>
                            <Image
                                src="/img/gallery/img11.jpg"
                                alt="Gallery image 11"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                quality={80}
                                loading="lazy"
                                className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
                            <span className="text-white font-medium text-sm">Jigga Cafe Experience</span>
                        </div>
                    </div>
                    
                    <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group bg-transparent p-0">
                        <div className="w-full" style={{ paddingBottom: '100%', position: 'relative' }}>
                            <Image
                                src="/img/gallery/img12.jpg"
                                alt="Gallery image 12"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                quality={80}
                                loading="lazy"
                                className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
                            <span className="text-white font-medium text-sm">Jigga Cafe Experience</span>
                        </div>
                    </div>
                    
                    <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group bg-transparent p-0">
                        <div className="w-full" style={{ paddingBottom: '100%', position: 'relative' }}>
                            <Image
                                src="/img/gallery/img13.jpg"
                                alt="Gallery image 13"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                quality={80}
                                loading="lazy"
                                className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
                            <span className="text-white font-medium text-sm">Jigga Cafe Experience</span>
                        </div>
                    </div>
                    
                    {/* Rest of the gallery */}
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <div
                            key={num}
                            className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group bg-transparent p-0"
                        >
                            <div className="w-full" style={{ paddingBottom: '100%', position: 'relative' }}>
                                <Image
                                    src={`/img/gallery/img${num}.jpg`}
                                    alt={`Gallery image ${num}`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    quality={80}
                                    loading="lazy"
                                    className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
                                <span className="text-white font-medium text-sm">Jigga Cafe Experience</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                <div className="flex justify-center mt-10">
                    <button className="px-8 py-3 bg-[#0a2342] text-white rounded-xl font-semibold hover:bg-[#0a2342]/90 transition-all duration-300 shadow-md hover:shadow-lg">
                        View Full Gallery
                    </button>
                </div>
            </div>
        </div>
    );
}
