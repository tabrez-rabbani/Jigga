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
    <section className="relative w-full h-screen flex flex-col bg-gradient-to-br from-[#0a1816] via-[var(--color-background)] to-[var(--color-secondary)] overflow-hidden">
      {/* Large Translucent Heading in Background */}
      <h1 className="absolute left-1/2 top-[15%] sm:top-[12%] md:top-[15%] lg:top-[18%] -translate-x-1/2 text-center whitespace-nowrap text-[8vw] sm:text-[7vw] md:text-[6vw] font-bold text-white/10 select-none z-0 tracking-tight leading-none pointer-events-none">Dabell & Pizza Cafe</h1>

      {/* Mobile Layout - Stacked vertically */}
      <div className="sm:hidden flex flex-col h-full relative z-30">
        {/* Logo at top - moved down slightly */}
        <div className="flex justify-center pt-34 pb-4">
          <div className="w-[180px] h-[220px]">
            <Image src="/img/logo_hero.png" alt="Hero Graphic" width={180} height={220} className="object-contain w-full h-full select-none pointer-events-none" priority />
          </div>
        </div>

        {/* Text content in middle - adjusted spacing */}
        <div className="flex-1 flex flex-col justify-center px-6 pb-4 gap-2">
          <h2 className="text-xl font-bold text-white text-center mb-1">Start Your Own &#39;JIGGA&#39; Café</h2>
          <div className="text-base text-[var(--color-accent)] font-semibold text-center mb-1">Serve authentic Dabeli & Pizza with a desi twist.</div>
          <div className="text-sm text-white/90 text-center mb-1">Be your own boss — low investment, high returns!</div>
          <div className="text-sm text-[var(--color-primary)] font-semibold text-center mb-1">Franchise Now Available Across India</div>
          <div className="text-sm text-white/80 text-center mb-1">👉 Dine-in | Takeaway | Online Orders</div>
          <div className="text-sm text-[var(--color-secondary)] font-semibold text-center mb-3">Join the JIGGA family today!</div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-2">
            <button type="button" onClick={() => setShowRequestCallModal(true)} className="px-7 py-2.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-black font-bold text-base shadow-xl hover:from-[var(--color-secondary)] hover:to-[var(--color-accent)] transition-all border border-white/10 backdrop-blur flex items-center justify-center gap-2 whitespace-nowrap">📞 Request a Call</button>
            <Link href="/franchiseapply" className="px-7 py-2.5 rounded-full bg-[rgba(255,255,255,0.10)] text-white font-bold text-base shadow-xl border border-white/10 hover:bg-white/20 transition-all backdrop-blur flex items-center justify-center gap-2 whitespace-nowrap">Apply for Franchise</Link>
          </div>
        </div>

        {/* Stats at bottom - reduced padding */}
        <div className="px-4 pb-4">
          <div className="p-3 rounded-2xl bg-[rgba(20,40,36,0.92)] backdrop-blur-2xl shadow-2xl border border-white/10 flex flex-col gap-1.5">
            <div className="text-sm font-bold text-white mb-1 text-center">JIGGA Franchise Stats</div>
            <div className="flex items-center justify-between text-white/80 text-xs mb-1">
              <span>Customer Satisfaction</span>
              <span className="font-bold text-[var(--color-primary)]">95%</span>
            </div>
            <div className="flex items-center justify-between text-white/80 text-xs mb-1">
              <span>Franchise Success Rate</span>
              <span className="font-bold text-[var(--color-accent)]">89%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-1">
              <div className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" style={{ width: '89%' }}></div>
            </div>
            <div className="flex items-center justify-between text-white/80 text-xs">
              <span>Daily Footfall Avg.</span>
              <span className="font-bold text-[var(--color-secondary)]">200+ People</span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop/Tablet Layout - Original horizontal layout */}
      <div className="hidden sm:flex items-end justify-start h-full relative z-30">
        {/* Centered Hero Image - responsive sizing */}
        <div className="absolute left-1/2 bottom-4 sm:bottom-6 md:bottom-8 -translate-x-1/2 z-20 flex flex-col items-center w-[320px] h-[360px] md:w-[370px] md:h-[420px] lg:w-[440px] lg:h-[500px]">
          <Image src="/img/logo_hero.png" alt="Hero Graphic" width={440} height={500} className="object-contain object-bottom w-full h-full select-none pointer-events-none" priority />
        </div>

        {/* Main Content - responsive positioning and sizing */}
        <div className="relative z-30 flex flex-col items-start justify-end w-full px-6 md:px-8 lg:px-20 pb-8 md:pb-16 lg:pb-20 gap-4 md:gap-5 max-w-sm md:max-w-md lg:max-w-xl">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white flex items-center gap-2 mb-1">Start Your Own &#39;JIGGA&#39; Café</h2>
          <div className="text-base md:text-lg lg:text-xl text-[var(--color-accent)] font-semibold mb-1">Serve authentic Dabeli & Pizza with a desi twist.</div>
          <div className="text-sm md:text-lg text-white/90 mb-1">Be your own boss — low investment, high returns!</div>
          <div className="text-sm md:text-lg text-[var(--color-primary)] font-semibold mb-1">Franchise Now Available Across India</div>
          <div className="text-sm md:text-base text-white/80 mb-2">👉 Dine-in | Takeaway | Online Orders</div>
          <div className="text-sm md:text-base text-[var(--color-secondary)] font-semibold mb-2">Join the JIGGA family today!</div>

          {/* CTA Buttons - responsive layout */}
          <div className="flex flex-row gap-4 mt-2">
            <button type="button" onClick={() => setShowRequestCallModal(true)} className="px-7 py-2.5 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-black font-bold text-base shadow-xl hover:from-[var(--color-secondary)] hover:to-[var(--color-accent)] transition-all border border-white/10 backdrop-blur flex items-center gap-2 whitespace-nowrap">📞 Request a Call</button>
            <Link href="/franchiseapply" className="px-7 py-2.5 rounded-full bg-[rgba(255,255,255,0.10)] text-white font-bold text-base shadow-xl border border-white/10 hover:bg-white/20 transition-all backdrop-blur flex items-center gap-2 whitespace-nowrap">Apply for Franchise</Link>
          </div>
        </div>

        {/* Social icons - responsive positioning and visibility */}
        <div className="flex flex-col items-center absolute right-8 md:right-12 top-[26%] md:top-[28%] z-50">
          <div className="flex flex-col items-center gap-4 md:gap-5 px-3 py-4 md:py-5 rounded-full bg-[rgba(20,40,36,0.82)] backdrop-blur-2xl shadow-xl border border-white/10">
            <a href="#" className="w-7 h-7 flex items-center justify-center text-white text-xl hover:text-[var(--color-primary)] transition" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className="w-7 h-7 flex items-center justify-center text-white text-xl hover:text-[var(--color-primary)] transition" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" className="w-7 h-7 flex items-center justify-center text-white text-xl hover:text-[var(--color-primary)] transition" aria-label="X">
              <FaXTwitter />
            </a>
          </div>
        </div>

        {/* Right-side floating stats card - responsive positioning and sizing */}
        <div className="flex flex-col items-end absolute right-8 md:right-12 bottom-18 md:bottom-20 z-40">
          <div className="p-5 md:p-6 rounded-2xl bg-[rgba(20,40,36,0.92)] backdrop-blur-2xl shadow-2xl border border-white/10 flex flex-col gap-3 w-[280px] md:w-[300px]">
            <div className="text-lg font-bold text-white mb-1">JIGGA Franchise Stats</div>
            <div className="flex items-center justify-between text-white/80 text-base mb-1">
              <span>Customer Satisfaction</span>
              <span className="font-bold text-[var(--color-primary)]">95%</span>
            </div>
            <div className="flex items-center justify-between text-white/80 text-base mb-1">
              <span>Franchise Success Rate</span>
              <span className="font-bold text-[var(--color-accent)]">89%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mb-2">
              <div className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]" style={{ width: '89%' }}></div>
            </div>
            <div className="flex items-center justify-between text-white/80 text-base">
              <span>Daily Footfall Avg.</span>
              <span className="font-bold text-[var(--color-secondary)]">200+ People</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vignette overlay for deep effect */}
      <div className="pointer-events-none absolute inset-0 z-40" style={{ background: 'radial-gradient(ellipse at center,rgba(0,0,0,0) 60%,rgba(0,0,0,0.7) 100%)' }} />
      <CallbackFormModal isOpen={showRequestCallModal} onClose={() => setShowRequestCallModal(false)} />
    </section>
  );
} 