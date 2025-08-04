import Image from 'next/image';
import Link from 'next/link';

export default function FranchisePage() {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden pt-20 sm:pt-24">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(10,35,66,0.04),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,199,44,0.05),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="mb-6 text-sm font-semibold text-[#0a2342]/60 tracking-widest uppercase">
            Business Opportunity
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0a2342] leading-tight mb-6">
            <span className="bg-gradient-to-r from-[#0a2342] via-[#1d3557] to-[#2c5f7c] bg-clip-text text-transparent">
              Franchise
            </span>
            <br />
            <span className="text-[#0a2342]">Models</span>
          </h1>
          <p className="text-lg text-[#0a2342]/70 max-w-3xl mx-auto">
            Join the Jigga Dabeli & Pizza Cafe family and start your entrepreneurial journey with our proven franchise models
          </p>
        </div>

        {/* Two Column Layout - FOFO vs FOCO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">

          {/* FOFO Model - Left Column */}
          <div className="bg-transparent lg:bg-gradient-to-br lg:from-white lg:to-[#f8fafc] lg:border lg:border-[#0a2342]/10 lg:rounded-3xl lg:p-8 lg:shadow-xl lg:hover:shadow-2xl lg:transition-all lg:duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#0a2342] mb-4 border-b-2 border-[#ffc72c] pb-2 inline-block">
                FOFO Model
              </h2>
              <p className="text-[#0a2342]/80 text-lg font-medium mb-6">
                Franchise Owned, Franchise Operated
              </p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#0a2342] mb-4">Description:</h3>
              <p className="text-[#0a2342]/70 leading-relaxed mb-6">
                In the FOFO model, both the ownership and daily operations of the outlet are managed by the franchisee.
                The investor sets up the outlet with their own investment and operates it independently.
              </p>
              <p className="text-[#0a2342]/70 leading-relaxed mb-6">
                This model is ideal for individuals who want to run their own business with full control and active involvement.
              </p>
            </div>

            {/* Support Provided */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[#0a2342] mb-4">
                Jigga Dabeli & Pizza Cafe provides complete support:
              </h4>
              <ul className="space-y-3">
                {[
                  'Outlet setup',
                  'Menu and recipe training',
                  'Marketing material',
                  'Branding standards',
                  'No Royalty'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-[#0a2342]/70">
                    <div className="w-2 h-2 bg-[#0a2342] rounded-full mr-3 flex-shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Features */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[#0a2342] mb-4">Key Features:</h4>
              <ul className="space-y-3">
                {[
                  'Franchisee owns and operates the outlet',
                  'Brand provides setup assistance, training, and branding support',
                  'Higher profit potential with greater responsibility'
                ].map((feature, index) => (
                  <li key={index} className="flex items-start text-[#0a2342]/70">
                    <span className="text-green-600 mr-3 mt-1 flex-shrink-0">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Investment Options */}
            <div className="bg-[#0a2342]/5 rounded-2xl p-6 border-l-4 border-[#ffc72c]">
              <h4 className="text-lg font-semibold text-[#0a2342] mb-4">Investment Options:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-[#0a2342]">₹5 LKH</div>
                  <div className="text-sm text-[#0a2342]/60">Basic Setup</div>
                </div>
                <div className="text-center bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-[#0a2342]">₹15 LKH</div>
                  <div className="text-sm text-[#0a2342]/60">Standard</div>
                </div>
              </div>
              <div className="text-center mt-4 bg-white p-3 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-[#0a2342]">₹25 LKH</div>
                <div className="text-sm text-[#0a2342]/60">Premium Setup</div>
              </div>
            </div>
          </div>

          {/* FOCO Model - Right Column */}
          <div className="bg-transparent lg:bg-gradient-to-br lg:from-white lg:to-[#f8fafc] lg:border lg:border-[#0a2342]/10 lg:rounded-3xl lg:p-8 lg:shadow-xl lg:hover:shadow-2xl lg:transition-all lg:duration-300 relative mt-12 lg:mt-0">
            {/* Coming Soon Badge */}
            <div className="absolute top-0 lg:top-4 right-0 lg:right-4 bg-gradient-to-r from-[#ffc72c] to-[#e6b325] text-[#0a2342] px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              Coming Soon
            </div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#0a2342] mb-4 border-b-2 border-[#ffc72c] pb-2 inline-block">
                FOCO Model
              </h2>
              <p className="text-[#0a2342]/80 text-lg font-medium mb-6">
                Franchise Owned, Company Operated
              </p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#0a2342] mb-4">Description:</h3>
              <p className="text-[#0a2342]/70 leading-relaxed mb-6">
                In the FOCO model, the investor owns the outlet, but the day-to-day operations are managed entirely by the Jigga team.
                You invest in the outlet, and the company takes care of everything—from hiring staff to managing operations and marketing.
              </p>
              <p className="text-[#0a2342]/70 leading-relaxed mb-6">
                This model is perfect for passive investors who may not have business experience or prefer to earn without handling daily operations.
              </p>
              <p className="text-[#0a2342]/70 leading-relaxed">
                The company offers a fixed monthly return or a profit-sharing model, depending on the agreement.
              </p>
            </div>

            {/* Key Features */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[#0a2342] mb-4">Key Features:</h4>
              <ul className="space-y-3">
                {[
                  'Franchisee owns the outlet, but it\'s operated by the company',
                  'Day-to-day operations handled by the Jigga team',
                  'Fixed return on investment or profit-sharing option',
                  'Ideal for passive investors looking for stable income'
                ].map((feature, index) => (
                  <li key={index} className="flex items-start text-[#0a2342]/70">
                    <span className="text-green-600 mr-3 mt-1 flex-shrink-0">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Investment Options */}
            <div className="bg-[#0a2342]/5 rounded-2xl p-6 border-l-4 border-[#ffc72c]">
              <h4 className="text-lg font-semibold text-[#0a2342] mb-4">Investment Option:</h4>
              <div className="text-center bg-white p-4 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-[#0a2342] mb-2">₹50 LKH</div>
                <div className="text-sm text-[#0a2342]/60 mb-4">Cloud Kitchen Setup</div>
                <div className="bg-gradient-to-r from-[#0a2342] to-[#1d3557] text-white px-4 py-2 rounded-lg text-sm font-medium inline-block">
                  Company Operated
                </div>
              </div>
            </div>

            {/* Additional Benefits */}
            <div className="mt-8 bg-gradient-to-r from-[#0a2342]/10 to-[#1d3557]/10 rounded-2xl p-6 border-l-4 border-[#1d3557]">
              <h4 className="text-lg font-semibold text-[#0a2342] mb-3">Perfect For:</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center bg-white/50 p-2 rounded-lg">
                  <span className="text-[#0a2342] mr-2">•</span>
                  <span className="text-sm text-[#0a2342]/80 font-medium">Busy professionals</span>
                </div>
                <div className="flex items-center bg-white/50 p-2 rounded-lg">
                  <span className="text-[#0a2342] mr-2">•</span>
                  <span className="text-sm text-[#0a2342]/80 font-medium">Passive income seekers</span>
                </div>
                <div className="flex items-center bg-white/50 p-2 rounded-lg">
                  <span className="text-[#0a2342] mr-2">•</span>
                  <span className="text-sm text-[#0a2342]/80 font-medium">First-time investors</span>
                </div>
                <div className="flex items-center bg-white/50 p-2 rounded-lg">
                  <span className="text-[#0a2342] mr-2">•</span>
                  <span className="text-sm text-[#0a2342]/80 font-medium">Stable return seekers</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-[#0a2342] to-[#1d3557] rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Franchise Journey?</h3>
            <p className="text-lg mb-6 opacity-90">
              Join the Jigga Dabeli & Pizza Cafe family and build a successful food business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/franchiseapply"
                className="inline-block px-8 py-4 bg-white text-[#0a2342] font-semibold rounded-xl text-base transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                Apply for FOFO
              </Link>
              <button
                className="inline-block px-8 py-4 border-2 border-white text-white font-semibold rounded-xl text-base transition-all duration-200 opacity-60 cursor-not-allowed"
                disabled
              >
                Apply for FOCO (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
