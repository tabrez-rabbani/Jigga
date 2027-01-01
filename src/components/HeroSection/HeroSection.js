"use client";
import Image from 'next/image';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { useState } from 'react';
import CallbackFormModal from '../RequestCallModal';
import Link from 'next/link';

export default function HeroSection() {
  const [showRequestCallModal, setShowRequestCallModal] = useState(false);
  return (
    <section className="relative w-full h-screen flex flex-col overflow-hidden">
      {/* Background Image with Next.js Image component */}
      <div className="absolute inset-0 z-0 bg-[#ffc72c]">
        <Image
          src="/img/hero_section.png"
          alt="Hero background"
          fill
          priority
          quality={75}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFdQIwcIB0NAAAAABJRU5ErkJggg=="
        />
      </div>
      {/* Large Translucent Heading in Background */}
      <h1 className="absolute left-1/2 top-[12%] sm:top-[10%] md:top-[15%] lg:top-[18%] -translate-x-1/2 text-center whitespace-nowrap text-[8vw] sm:text-[7vw] md:text-[4vw] font-bold text-black select-none z-10 tracking-tight leading-none pointer-events-none">Jigga Dabeli & Pizza Cafe</h1>

      {/* Mobile Layout - Stacked vertically */}
      <div className="sm:hidden flex flex-col h-full relative z-30">
        {/* Logo at top - moved down slightly */}
        <div className="flex justify-center pt-34 pb-4">
          <div className="w-[150px] h-[190px]">
            <Image src="/img/jigga1.png" alt="Hero Graphic" width={150} height={190} className="object-contain w-full h-full select-none pointer-events-none" priority />
          </div>
        </div>

        {/* Text content in middle - adjusted spacing */}
        <div className="flex-1 flex flex-col justify-center px-6 pb-4 gap-2">
          <h2 className="text-xl font-bold text-black text-center mb-1">Start Your Own &#39;JIGGA&#39;<br />Dabeli & Pizza Cafe</h2>
          <div className="text-base text-[#0097b2] font-semibold text-center mb-1">Serve authentic Dabeli & Pizza with a desi twist.</div>
          <div className="text-sm text-black text-center mb-1">Be your own boss — low investment, high returns!</div>
          <div className="text-sm text-[#0097b2] font-semibold text-center mb-1">Franchise Now Available Across India</div>
          <div className="text-sm text-black text-center mb-1">Dine-in | Takeaway | Online Orders</div>
          <div className="text-sm text-[#0097b2] font-semibold text-center mb-3">Join the JIGGA family today!</div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-2">
            <button type="button" onClick={() => setShowRequestCallModal(true)} className="px-7 py-2.5 rounded-full bg-[#4CAF50] text-white font-bold text-base shadow-xl hover:bg-[#45a049] transition-all border border-[#45a049] backdrop-blur flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer">Request a Call</button>
            <Link href="/franchiseapply" className="px-7 py-2.5 rounded-full bg-[rgba(0,0,0,0.15)] text-black font-bold text-base shadow-xl border border-black/20 hover:bg-black/20 transition-all backdrop-blur flex items-center justify-center gap-2 whitespace-nowrap">Apply for Franchise</Link>
          </div>
        </div>

        {/* Stats at bottom - reduced padding */}
      </div>

      {/* Desktop/Tablet Layout - Original horizontal layout */}
      <div className="hidden sm:flex items-end justify-start h-full relative z-30">
        {/* Centered Hero Image - responsive sizing */}
        <div className="absolute left-1/2 bottom-4 sm:bottom-6 md:bottom-8 -translate-x-1/2 z-20 flex flex-col items-center w-[280px] h-[320px] md:w-[330px] md:h-[380px] lg:w-[400px] lg:h-[460px]">
          <Image src="/img/jigga1.png" alt="Hero Graphic" width={400} height={460} className="object-contain object-bottom w-full h-full select-none pointer-events-none" priority />
        </div>

        {/* Main Content - responsive positioning and sizing */}
        <div className="relative z-30 flex flex-col items-start justify-end w-full px-6 md:px-8 lg:px-20 pb-8 md:pb-16 lg:pb-14 gap-4 md:gap-5 max-w-sm md:max-w-md lg:max-w-xl">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black flex flex-col items-start gap-2 mb-1">Start Your Own &#39;JIGGA&#39;<br />Dabeli & Pizza Cafe</h2>
          <div className="text-base md:text-lg lg:text-xl text-[#0097b2] font-semibold mb-1">Serve authentic Dabeli & Pizza with a desi twist.</div>
          <div className="text-sm md:text-lg text-black mb-1">Be your own boss — low investment, high returns!</div>
          <div className="text-sm md:text-lg text-[#0097b2] font-semibold mb-1">Franchise Now Available Across India</div>
          <div className="text-sm md:text-base text-black mb-2">Dine-in | Takeaway | Online Orders</div>
          <div className="text-sm md:text-base text-[#0097b2] font-semibold mb-2">Join the JIGGA family today!</div>

          {/* CTA Buttons - responsive layout */}
          <div className="flex flex-row gap-4 mt-2">
            <button type="button" onClick={() => setShowRequestCallModal(true)} className="px-7 py-2.5 rounded-full bg-[#4CAF50] text-white font-bold text-base shadow-xl hover:bg-[#45a049] transition-all border border-[#45a049] backdrop-blur flex items-center gap-2 whitespace-nowrap cursor-pointer">Request a Call</button>
            <Link href="/franchiseapply" className="px-7 py-2.5 rounded-full bg-[rgba(0,0,0,0.15)] text-black font-bold text-base shadow-xl border border-black/20 hover:bg-black/20 transition-all backdrop-blur flex items-center gap-2 whitespace-nowrap">Apply for Franchise</Link>
          </div>
        </div>

        {/* Social icons - responsive positioning and visibility */}
        <div className="flex flex-col items-center absolute right-8 md:right-12 top-[26%] md:top-[28%] z-50">
          <div className="flex flex-col items-center gap-4 md:gap-5 px-3 py-4 md:py-5 rounded-full bg-[rgba(0,0,0,0.25)] backdrop-blur-2xl shadow-xl border border-black/10">
            <a href="https://www.instagram.com/jiggadabeli_official?igsh=cGJqZjFidzVxdThn" target="_blank" rel="noopener noreferrer" className="w-7 h-7 flex items-center justify-center text-black text-xl hover:text-[#0097b2] transition" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61578205075795" target="_blank" rel="noopener noreferrer" className="w-7 h-7 flex items-center justify-center text-black text-xl hover:text-[#0097b2] transition" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" className="w-7 h-7 flex items-center justify-center text-black text-xl hover:text-[#0097b2] transition" aria-label="X">
              <FaXTwitter />
            </a>
          </div>
        </div>

        {/* Right-side floating stats card - responsive positioning and sizing */}
        <div className="flex flex-col items-end absolute right-8 md:right-12 bottom-18 md:bottom-20 z-40">
          <div className="p-5 md:p-6 rounded-2xl bg-[rgba(0,0,0,0.25)] backdrop-blur-2xl shadow-2xl border border-black/10 flex flex-col gap-3 w-[280px] md:w-[300px]">
            <div className="text-lg font-bold text-black mb-1">JIGGA Franchise Stats</div>
            <div className="flex items-center justify-between text-black text-base mb-1">
              <span>Customer Satisfaction</span>
              <span className="font-bold text-black">95%</span>
            </div>
            <div className="flex items-center justify-between text-black text-base mb-1">
              <span>Franchise Success Rate</span>
              <span className="font-bold text-black">89%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden mb-2">
              <div className="h-full bg-[#4CAF50]" style={{ width: '89%' }}></div>
            </div>
            <div className="flex items-center justify-between text-black text-base">
              <span>Daily Footfall Avg.</span>
              <span className="font-bold text-black">200+ People</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vignette overlay for deep effect - removed for yellow background */}
      <CallbackFormModal isOpen={showRequestCallModal} onClose={() => setShowRequestCallModal(false)} />
    </section>
  );
} 