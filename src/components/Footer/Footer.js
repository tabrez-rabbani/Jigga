import Image from 'next/image';
import Link from 'next/link';
import {
    FaInstagram,
    FaFacebookF,
    FaLinkedinIn,
    FaYoutube,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import {
    TrophyIcon,
    StarIcon,
    HeartIcon,
    BuildingStorefrontIcon
} from '@heroicons/react/24/solid';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Menu', href: '/menu' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'Contact', href: '/contact' }
    ];

    const franchiseLinks = [
        { name: 'Franchise Opportunities', href: '/franchise' },
        { name: 'Investment Plans', href: '/investment' },
        { name: 'Apply Now', href: '/franchiseapply' },
        { name: 'Franchise Support', href: '/support' },
        { name: 'Success Stories', href: '/success-stories' }
    ];

    const legalLinks = [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms & Conditions', href: '/terms' },
        { name: 'Refund Policy', href: '/refund' },
        { name: 'Franchise Agreement', href: '/franchise-agreement' }
    ];

    const socialLinks = [
        { icon: FaInstagram, href: 'https://www.instagram.com/jiggadabeli_official?igsh=cGJqZjFidzVxdThn', label: 'Instagram', color: 'hover:text-pink-400' },
        { icon: FaFacebookF, href: 'https://www.facebook.com/profile.php?id=61578205075795', label: 'Facebook', color: 'hover:text-blue-400' },
        { icon: FaXTwitter, href: '#', label: 'Twitter', color: 'hover:text-gray-300' },
        { icon: FaLinkedinIn, href: '#', label: 'LinkedIn', color: 'hover:text-blue-300' },
        { icon: FaYoutube, href: '#', label: 'YouTube', color: 'hover:text-red-400' }
    ];

    return (
        <footer className="relative bg-white border-t border-gray-100">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,199,44,0.03),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(10,35,66,0.02),transparent_50%)]" />

            <div className="relative">
                {/* Main Footer Content */}
                <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                        {/* Company Info */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0a2342] to-[#1d3557] flex items-center justify-center shadow-lg">
                                        <Image
                                            src="/img/logo.jpg"
                                            alt="Jigga Dabeli Logo"
                                            width={32}
                                            height={32}
                                            className="object-cover rounded-xl"
                                        />
                                    </div>
                                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#ffc72c] rounded-full flex items-center justify-center">
                                        <TrophyIcon className="w-2.5 h-2.5 text-[#0a2342]" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#0a2342] tracking-tight">JIGGA</h3>
                                    <p className="text-sm text-[#1d3557] font-medium">Dabeli & Pizza Cafe</p>
                                </div>
                            </div>

                            <p className="text-[#0a2342]/70 leading-relaxed mb-6 text-sm">
                                India&#39;s most loved fusion food franchise. Experience the perfect blend of
                                traditional street food with modern culinary excellence.
                            </p>

                            <div className="flex items-center gap-2 text-sm text-[#ffc72c] font-semibold mb-4">
                                <StarIcon className="w-4 h-4" />
                                <span>Premium Franchise Partner</span>
                            </div>

                            {/* Social Links */}
                            <div className="flex items-center gap-3">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        aria-label={social.label}
                                        className={`w-10 h-10 rounded-xl bg-[#f8f8f8] flex items-center justify-center text-[#0a2342]/60 hover:bg-[#ffc72c] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
                                        {...(social.label === 'Instagram' || social.label === 'Facebook' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    >
                                        <social.icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-bold text-[#0a2342] mb-6 flex items-center gap-2">
                                <HeartIcon className="w-5 h-5 text-[#ffc72c]" />
                                Quick Links
                            </h4>
                            <ul className="space-y-3">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link
                                            href={link.href}
                                            className="text-[#0a2342]/70 hover:text-[#ffc72c] transition-colors duration-300 text-sm font-medium flex items-center gap-2 group"
                                        >
                                            <div className="w-1.5 h-1.5 bg-[#ffc72c]/40 rounded-full group-hover:bg-[#ffc72c] transition-colors"></div>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Franchise Links */}
                        <div>
                            <h4 className="text-lg font-bold text-[#0a2342] mb-6 flex items-center gap-2">
                                <BuildingStorefrontIcon className="w-5 h-5 text-[#ffc72c]" />
                                Franchise
                            </h4>
                            <ul className="space-y-3">
                                {franchiseLinks.map((link, index) => (
                                    <li key={index}>
                                        {link.name === 'Apply Now' || link.name === 'Franchise Opportunities' ? (
                                            <Link
                                                href={link.href}
                                                className={`text-sm font-medium flex items-center gap-2 group transition-colors duration-300 ${link.name === 'Apply Now' ? 'text-[#ffc72c] font-semibold' : 'text-[#0a2342]/70 hover:text-[#ffc72c]'}`}
                                            >
                                                <div className={`w-1.5 h-1.5 rounded-full ${link.name === 'Apply Now' ? 'bg-[#ffc72c]' : 'bg-[#ffc72c]/40 group-hover:bg-[#ffc72c]'}`}></div>
                                                {link.name}
                                            </Link>
                                        ) : (
                                            <span className="text-[#0a2342]/50 text-sm font-medium flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 bg-[#0a2342]/20 rounded-full"></div>
                                                {link.name}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-lg font-bold text-[#0a2342] mb-6">Get In Touch</h4>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-[#ffc72c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <FaPhoneAlt className="w-3.5 h-3.5 text-[#ffc72c]" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[#0a2342]">Call Us</p>
                                        <p className="text-sm text-[#0a2342]/70">7982358488</p>
                                        <p className="text-xs text-[#0a2342]/50">Mon-Sun: 9 AM - 10 PM</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-[#ffc72c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <FaEnvelope className="w-3.5 h-3.5 text-[#ffc72c]" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[#0a2342]">Email Us</p>
                                        <p className="text-sm text-[#0a2342]/70">Jiggadabeli@gmail.com</p>
                                        <p className="text-xs text-[#0a2342]/50">Quick Response Guaranteed</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-[#ffc72c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#ffc72c]" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[#0a2342]">Head Office</p>
                                        <p className="text-sm text-[#0a2342]/70">Pune, Maharashtra</p>
                                        <p className="text-xs text-[#0a2342]/50">India</p>
                                    </div>
                                </div>
                            </div>

                            {/* Franchise CTA */}
                            <div className="mt-6 p-4 bg-gradient-to-r from-[#ffc72c]/10 to-[#ffc72c]/5 rounded-2xl border border-[#ffc72c]/20">
                                <p className="text-sm font-semibold text-[#0a2342] mb-2">Ready to Start?</p>
                                <Link
                                    href="/franchiseapply"
                                    className="inline-flex items-center gap-2 bg-[#ffc72c] text-[#0a2342] px-4 py-2 rounded-xl text-sm font-bold hover:bg-[#e6b325] transition-all duration-300 hover:scale-105 shadow-lg"
                                >
                                    Apply for Franchise
                                    <TrophyIcon className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-100 bg-[#f8f8f8]/50">
                    <div className="max-w-7xl mx-auto px-6 py-8">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

                            {/* Copyright */}
                            <div className="flex flex-col lg:flex-row items-center gap-4 text-center lg:text-left">
                                <p className="text-sm text-[#0a2342]/60">
                                    © {currentYear} Jigga Dabeli & Pizza Cafe. All rights reserved.
                                </p>
                                <div className="hidden lg:block w-px h-4 bg-[#0a2342]/20"></div>
                                <p className="text-xs text-[#0a2342]/50">
                                    Proudly serving authentic flavors across India
                                </p>
                            </div>

                            {/* Legal Links */}
                            <div className="flex flex-wrap items-center justify-center gap-1">
                                {legalLinks.map((link, index) => (
                                    <div key={index} className="flex items-center">
                                        <span
                                            className="text-xs text-[#0a2342]/50 px-3 py-1 rounded-lg"
                                        >
                                            {link.name}
                                        </span>
                                        {index < legalLinks.length - 1 && (
                                            <div className="w-px h-3 bg-[#0a2342]/20"></div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Awards & Recognition */}
                        <div className="mt-6 pt-6 border-t border-gray-100/50">
                            <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
                                <div className="flex items-center gap-2 text-xs text-[#0a2342]/50">
                                    <TrophyIcon className="w-4 h-4 text-[#ffc72c]" />
                                    <span>Best Food Franchise 2024</span>
                                </div>
                                <div className="hidden lg:block w-px h-4 bg-[#0a2342]/20"></div>
                                <div className="flex items-center gap-2 text-xs text-[#0a2342]/50">
                                    <StarIcon className="w-4 h-4 text-[#ffc72c]" />
                                    <span>ISO 22000:2018 Certified</span>
                                </div>
                                <div className="hidden lg:block w-px h-4 bg-[#0a2342]/20"></div>
                                <div className="flex items-center gap-2 text-xs text-[#0a2342]/50">
                                    <HeartIcon className="w-4 h-4 text-[#ffc72c]" />
                                    <span>50,000+ Happy Customers</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
