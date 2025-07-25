"use client";

import { SparklesIcon, TrophyIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import CallbackFormModal from '../RequestCallModal';
import Link from 'next/link';

export default function FranchiseCTA() {
  const [showRequestCallModal, setShowRequestCallModal] = useState(false);
  return (
    <div className="relative py-10 sm:py-16 md:py-24 bg-gradient-to-br from-[#0a2342] via-[#1d3557] to-[#05152a] overflow-hidden">
      {/* Background Patterns */}
      <div className={`absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffc72c' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] opacity-30`}></div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-[#ffc72c]/20 border border-[#ffc72c]/30 text-[#ffc72c] text-xs sm:text-sm font-semibold">
            <SparklesIcon className="h-4 w-4" />
            Limited Time Franchise Opportunity
          </div>
        </div>

        <h2 className="text-2xl sm:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-8">
          Ready to Build Your
          <span className="text-[#ffc72c]"> Empire?</span>
        </h2>

        <p className="text-base sm:text-xl text-white/80 leading-relaxed mb-6 sm:mb-12 max-w-2xl mx-auto">
          Join India&#39;s most prestigious food franchise network. Start your entrepreneurial
          journey with time-tested recipes for unprecedented success and profitability.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <Link href="/franchiseapply">
            <button className="group bg-[#ffc72c] text-[#0a2342] px-6 py-3 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg font-bold shadow-2xl hover:bg-[#e6b325] transition-all duration-300 transform hover:scale-105 hover:shadow-[#ffc72c]/25">
              <span className="flex items-center gap-2 sm:gap-3">
                Get Franchise Package
                <TrophyIcon className="h-5 w-5 sm:h-6 sm:w-6 group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </Link>
          <button
            className="text-base sm:text-lg font-semibold text-white hover:text-[#ffc72c] transition-colors duration-300 flex items-center gap-2 border-2 border-white/20 px-6 py-3 sm:px-8 sm:py-5 rounded-xl sm:rounded-2xl hover:border-[#ffc72c]/50"
            onClick={() => setShowRequestCallModal(true)}
          >
            Schedule a Call
            <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-2" />
          </button>
        </div>

        <CallbackFormModal isOpen={showRequestCallModal} onClose={() => setShowRequestCallModal(false)} />

        <div className="mt-8 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-center">
          <div className="text-white/80">
            <div className="text-lg sm:text-2xl font-bold text-[#ffc72c] mb-1 sm:mb-2">₹15 Lakhs+</div>
            <div className="text-xs sm:text-sm">Average Annual Revenue</div>
          </div>
          <div className="text-white/80">
            <div className="text-lg sm:text-2xl font-bold text-[#ffc72c] mb-1 sm:mb-2">85%</div>
            <div className="text-xs sm:text-sm">Franchise Success Rate</div>
          </div>
          <div className="text-white/80">
            <div className="text-lg sm:text-2xl font-bold text-[#ffc72c] mb-1 sm:mb-2">6 Months</div>
            <div className="text-xs sm:text-sm">Average ROI Timeline</div>
          </div>
        </div>
      </div>
    </div>
  );
}
