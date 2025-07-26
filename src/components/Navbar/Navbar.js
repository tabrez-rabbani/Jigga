'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="inline-block align-middle mr-1"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M10 2C12.5 5.5 12.5 14.5 10 18C7.5 14.5 7.5 5.5 10 2Z" stroke="currentColor" strokeWidth="1.5" /><path d="M2 10H18" stroke="currentColor" strokeWidth="1.5" /></svg>
  );
}

function ChevronDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="inline-block align-middle ml-1"><path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function HamburgerIcon({ isOpen }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
      <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></div>
      <div className={`w-4 h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
    </div>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/') {
      setScrolled(true);
      return;
    }
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-6xl">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center justify-between">
        {/* Logo - outside border */}
        <div className="flex-1 flex items-center justify-start">
          <Link href="/" className="flex items-center gap-2 select-none">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] shadow-lg overflow-hidden">
              <Image src="/img/logo.jpg" alt="Logo" width={44} height={44} className="object-cover rounded-full" priority />
            </span>
            <div className={`flex flex-col leading-tight transition-all duration-300 ${scrolled
              ? 'text-[#0a2342] bg-white/80 px-2 rounded drop-shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
              : 'text-white'
              }`}>
              <span className="text-xl font-semibold tracking-wide">JIGGA</span>
              <span className="text-xs font-medium -mt-0.5">Dabeli & Pizza Cafe</span>
            </div>
          </Link>
        </div>
        {/* Nav Links - inside border, centered, glassy pills */}
        <div className="flex-1 flex items-center justify-center">
          <div className="rounded-full bg-[rgba(20,40,36,0.72)] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] px-4 py-2 flex items-center gap-2 text-white/80 font-medium text-base">
            <Link href="/" className="px-5 py-2 rounded-full bg-white/10 text-white font-semibold shadow-inner border border-white/10 backdrop-blur-[2px] transition-all">Home</Link>
            <Link href="/about" className="px-5 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all">About</Link>
            <Link href="/menu" className="px-5 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all">Menu</Link>
            <Link href="/pricing" className="px-5 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all">Pricing</Link>
            <Link href="/gallery" className="px-5 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all">Gallery</Link>
            <Link href="/contact" className="px-5 py-2 rounded-full bg-white/10 text-white font-semibold shadow-inner border border-white/10 backdrop-blur-[2px] transition-all">Contact</Link>
          </div>
        </div>
        {/* CTA Button - outside border, right */}
        <div className="flex-1 flex items-center justify-end">
          <Link href="/franchiseapply" className="px-7 py-2 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-black font-bold shadow-[0_4px_24px_0_rgba(62,233,125,0.25)] hover:from-[var(--color-secondary)] hover:to-[var(--color-accent)] transition-all text-base border-2 border-white/10">Franchise Apply</Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 select-none" onClick={closeMenu}>
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] shadow-lg overflow-hidden">
            <Image src="/img/logo.jpg" alt="Logo" width={36} height={36} className="object-cover rounded-full" priority />
          </span>
          <div className={`flex flex-col leading-tight transition-all duration-300 ${scrolled
            ? 'text-[#0a2342] bg-white/80 px-2 rounded drop-shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
            : 'text-white'
            }`}>
            <span className="text-lg font-semibold tracking-wide">JIGGA</span>
            <span className="text-[10px] font-medium -mt-0.5">Dabeli & Pizza Cafe</span>
          </div>
        </Link>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="p-2 rounded-full bg-[rgba(20,40,36,0.72)] backdrop-blur-2xl border border-white/10 shadow-[0_4px_16px_0_rgba(31,38,135,0.37)] transition-all hover:bg-[rgba(20,40,36,0.85)]"
          aria-label="Toggle menu"
        >
          <HamburgerIcon isOpen={isMenuOpen} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40" onClick={closeMenu}>
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[90vw] max-w-sm">
            <div className="rounded-2xl bg-[rgba(20,40,36,0.95)] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] p-6">
              {/* Mobile Nav Links */}
              <div className="flex flex-col gap-2 mb-6">
                <Link href="/" onClick={closeMenu} className="px-4 py-2 rounded-full bg-white/10 text-white font-semibold shadow-inner border border-white/10 backdrop-blur-[2px] transition-all text-center">Home</Link>
                <Link href="/about" onClick={closeMenu} className="px-4 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all text-center text-white/80">About</Link>
                <Link href="/menu" onClick={closeMenu} className="px-4 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all text-center text-white/80">Menu</Link>
                <Link href="/pricing" onClick={closeMenu} className="px-4 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all text-center text-white/80">Pricing</Link>
                <Link href="/gallery" onClick={closeMenu} className="px-4 py-2 rounded-full hover:bg-white/5 hover:text-white transition-all text-center text-white/80">Gallery</Link>
                <Link href="/contact" onClick={closeMenu} className="px-4 py-2 rounded-full bg-white/10 text-white font-semibold shadow-inner border border-white/10 backdrop-blur-[2px] transition-all text-center">Contact</Link>
              </div>

              {/* Mobile CTA Button */}
              <div className="flex justify-center">
                <Link
                  href="/franchiseapply"
                  onClick={closeMenu}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-black font-bold shadow-[0_4px_24px_0_rgba(62,233,125,0.25)] hover:from-[var(--color-secondary)] hover:to-[var(--color-accent)] transition-all text-center border-2 border-white/10 w-auto mx-auto"
                >
                  Franchise Apply
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
} 