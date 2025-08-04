"use client";
import Image from 'next/image';
import {
  StarIcon,
  HeartIcon,
  UsersIcon,
  TrophyIcon,
  SparklesIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/solid';

export default function AboutPage() {
  const stats = [
    { id: 1, name: 'Happy Customers', value: '50K+', icon: UsersIcon },
    { id: 2, name: 'Franchise Locations', value: '25+', icon: TrophyIcon },
    { id: 3, name: 'Years of Experience', value: '10+', icon: StarIcon },
    { id: 4, name: 'Menu Items', value: '100+', icon: SparklesIcon },
  ];

  const values = [
    {
      name: 'Authentic Flavors',
      description: 'Traditional recipes with modern twist',
      icon: HeartIcon,
    },
    {
      name: 'Quality Ingredients',
      description: 'Fresh, premium ingredients sourced daily',
      icon: CheckCircleIcon,
    },
    {
      name: 'Customer First',
      description: 'Every meal crafted with love and care',
      icon: UsersIcon,
    },
  ];

  return (
    <div className="relative min-h-screen bg-white overflow-hidden pt-20 sm:pt-24">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,199,44,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(10,35,66,0.03),transparent_50%)]" />

      <div className="relative">
        {/* Hero Section */}
        <div className="pt-8 pb-6 sm:pt-10 sm:pb-8 md:pt-16 md:pb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              {/* Premium Badge */}
              <div className="mb-4 sm:mb-6 flex justify-center">
                <div className="relative rounded-full px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm leading-6 text-[#0a2342] bg-[#f8f8f8] border border-[#ffc72c]/20 hover:bg-[#e5e5e5] transition-all duration-300">
                  India&#39;s Most Premium Food Franchise{' '}
                  <span className="font-semibold text-[#ffc72c]">
                    Join the Elite <ArrowRightIcon className="inline h-4 w-4 ml-1" />
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a2342] leading-tight">
                About{' '}
                <span className="relative">
                  <span className="bg-gradient-to-r from-[#0a2342] via-[#1d3557] to-[#0a2342] bg-clip-text text-transparent">
                    Jigga Dabeli
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#ffc72c] to-[#e6b325] rounded-full"></div>
                </span>
                <br />
                <span className="text-2xl sm:text-3xl md:text-4xl text-[#1d3557] font-medium">& Pizza Cafe</span>
              </h1>

              <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl leading-relaxed text-[#0a2342]/70 max-w-2xl mx-auto">
                Where traditional Indian street food meets modern culinary excellence.
                Experience the perfect fusion of authentic dabeli and gourmet pizzas in an
                atmosphere of pure sophistication.
              </p>

              <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <button className="group relative overflow-hidden rounded-xl bg-[#0a2342] px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-xl hover:bg-[#05152a] transition-all duration-300 transform hover:scale-105">
                  <span className="relative z-10">Discover Our Story</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#ffc72c]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                <button className="text-base sm:text-lg font-semibold text-[#0a2342] hover:text-[#1d3557] transition-colors duration-300 flex items-center gap-2">
                  View Franchise Info
                  <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Stats Section */}
        <div className="py-8 sm:py-10 md:py-14 bg-gradient-to-b from-white to-[#f8f8f8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-12 md:mb-16">
              <h2 className="text-xs sm:text-sm font-semibold text-[#ffc72c] uppercase tracking-wide">Our Excellence</h2>
              <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a2342]">Numbers That Speak Success</p>
            </div>
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-md lg:max-w-none mx-auto">
              {stats.map((stat, index) => (
                <div
                  key={stat.id}
                  className={
                    `flex flex-col items-center text-center gap-2 ` +
                    `lg:bg-white lg:rounded-2xl lg:p-8 lg:shadow-lg lg:hover:shadow-2xl lg:transition-all lg:duration-500 lg:border lg:border-[#ffc72c]/10 lg:hover:border-[#ffc72c]/30 lg:relative`
                  }
                >
                  {/* Card top border for desktop */}
                  {index === 0 && (
                    <div className="hidden lg:block absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ffc72c] to-[#e6b325] rounded-t-2xl"></div>
                  )}
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-[#0a2342] to-[#1d3557] mb-2">
                    <stat.icon className="h-6 w-6 text-[#ffc72c]" />
                  </div>
                  <dd className="text-2xl font-bold text-[#0a2342]">{stat.value}</dd>
                  <dt className="text-xs font-medium text-[#0a2342]/70">{stat.name}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Main Story Section */}
        <div className="py-10 sm:py-14 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:gap-12 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-16 items-center">
              <div className="lg:pr-8">
                <div className="lg:max-w-xl">
                  <h2 className="text-xs sm:text-sm font-semibold text-[#ffc72c] uppercase tracking-wide mb-2 sm:mb-4">Our Journey</h2>
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0a2342] sm:text-5xl mb-4 sm:mb-8">
                    From Street Food Dreams to
                    <span className="text-[#1d3557]"> Franchise Empire</span>
                  </h3>

                  <div className="space-y-5 sm:space-y-8 text-base sm:text-lg leading-relaxed text-[#0a2342]/80">
                    <div className="relative pl-4 sm:pl-6 border-l-2 border-[#ffc72c]/30">
                      <p>
                        <span className="font-bold text-[#0a2342]">Jigga Dabeli & Pizza Cafe</span> is a unique food concept that blends traditional Indian street food like dabeli with modern pizza flavors.
                      </p>
                    </div>

                    <div className="relative pl-4 sm:pl-6 border-l-2 border-[#ffc72c]/30">
                      <p>
                        Our journey began with a simple idea — &#39;Taste that connects people:
                        <span className="italic font-semibold text-[#1d3557]"> &quot;Creating extraordinary taste experiences that unite cultures and create lasting memories.&quot;</span>
                      </p>
                    </div>

                    <div className="relative pl-4 sm:pl-6 border-l-2 border-[#ffc72c]/30">
                      <p>
                        We are unwavering believers in artisanal craftsmanship, premium ingredients, and authentic flavors that enchant the taste buds of every generation.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button className="group bg-gradient-to-r from-[#0a2342] to-[#1d3557] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex justify-center items-center">
                      <span className="flex items-center gap-2 justify-center text-center w-full">
                        Join Our Franchise
                        <SparklesIcon className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                      </span>
                    </button>
                    <button
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = '/img/Jigga_dabeli_&_pizza_cafe_profile.pdf';
                        link.download = 'Jigga_Dabeli_Pizza_Cafe_Brochure.pdf';
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="border-2 border-[#ffc72c] text-[#0a2342] px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-semibold hover:bg-[#ffc72c] hover:text-white transition-all duration-300"
                    >
                      Download Brochure
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                  <div className="relative group overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl aspect-[4/3]">
                    <Image
                      src="/img/about_img.png"
                      alt="Premium Jigga Dabeli Interior"
                      fill
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a2342]/30 via-transparent to-transparent"></div>
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-[#ffc72c] text-[#0a2342] px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-semibold">
                      Premium Experience
                    </div>
                  </div>

                  <div className="relative group overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl aspect-[16/9]">
                    <Image
                      src="/img/about_img2.png"
                      alt="Signature Gourmet Dishes"
                      fill
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a2342]/30 via-transparent to-transparent"></div>
                    <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-white/90 text-[#0a2342] px-2 py-1 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold backdrop-blur-sm">
                      Artisanal Creations
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-12 h-12 sm:w-24 sm:h-24 bg-[#ffc72c]/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-16 h-16 sm:w-32 sm:h-32 bg-[#0a2342]/10 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>
        </div>

        <section className="pt-4 pb-8 bg-gradient-to-b from-white to-[#f8f8f8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0a2342] mb-10 text-center">
              Brand <span className="relative inline-block">
                Strategy
                <span className="absolute left-0 -bottom-1 w-full h-2 bg-gradient-to-r from-[#ffc72c]/30 to-[#1d3557]/10 rounded-full -z-10"></span>
              </span>
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
              <div className="w-full md:w-1/2 flex justify-start">
                <div className="relative w-full max-w-2xl aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-[#0a2342]/10 bg-white">
                  <Image
                    src="/img/brand.png"
                    alt="Brand Strategy Left"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover object-center rounded-2xl"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex justify-end">
                <div className="relative w-full max-w-2xl aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-[#0a2342]/10 bg-white">
                  <Image
                    src="/img/about_img3.jpg"
                    alt="Brand Strategy Right"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover object-center rounded-2xl"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center items-stretch gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 max-w-xs w-full h-full flex flex-col items-center text-center border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#ffc72c]/20 text-2xl mb-4">⭐</div>
                <div className="font-bold underline text-lg mb-3">1. Unique Product Offering</div>
                <div className="font-semibold mb-2 text-base">A fusion concept of Dabeli & Pizza that creates differentiation in the market.</div>
                <div className="text-sm mb-2">Serving traditional Indian street food with a modern twist.</div>
                <div className="text-sm font-medium">Signature dishes: Special Dabeli Pizza, Loaded Dabeli, Desi Fusion Pizzas.</div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 max-w-xs w-full h-full flex flex-col items-center text-center border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#ffc72c]/20 text-2xl mb-4">⭐</div>
                <div className="font-bold underline text-lg mb-3">2. Target Audience Focus</div>
                <div className="font-semibold mb-2 text-base">Young foodies, college students, families, and working professionals.</div>
                <div className="text-sm mb-2">People who love to enjoy innovative and pocket-friendly food experiences.</div>
                <div className="text-sm font-medium">Social media active individuals who enjoy trying trending foods.</div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 max-w-xs w-full h-full flex flex-col items-center text-center border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#ffc72c]/20 text-2xl mb-4">💡</div>
                <div className="font-bold underline text-lg mb-3">3. Strong Brand Identity</div>
                <div className="font-semibold mb-2 text-base">Vibrant and youthful branding — the logo, colors, interiors, and packaging all tell the same story: fun, fresh, and flavorful.</div>
                <div className="text-sm mb-2">Tagline: &quot;A new flavor of taste, with Jigga!&quot;</div>
                <div className="text-sm font-medium">Focus on consistency across all touchpoints (cafe, delivery, online presence).</div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="w-full bg-[#ffc72c]/10 py-10 sm:py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-[#0a2342] mb-10">
              Why <span className="text-[#1d3557]">Choose Us</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {/* Row 1 */}
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">CHEF LESS MODEL</div>
                <div className="text-xs text-[#1d3557] mt-1">Easy to operate</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">50% to 60%</div>
                <div className="text-xs text-[#1d3557] mt-1">AVERAGE GROSS PROFIT</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">0% WASTAGE</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">TECH ENABLED</div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
              {/* Row 2 */}
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">QUICKEST ROI</div>
                <div className="text-xs text-[#1d3557] mt-1">ROI – 18 to 20 Months</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">LOW INVESTMENT</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">NO USE OF GAS</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">LOW RISK MANAGEMENT</div>
              </div>
              <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 border border-[#0a2342]/10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a259e9]/20 mb-3">
                  <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 text-[#a259e9]' fill='none' viewBox='0 0 24 24' stroke='currentColor'><circle cx='12' cy='12' r='10' strokeWidth='2' /><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2 12h20' /></svg>
                </div>
                <div className="font-bold text-lg text-[#0a2342] text-center">IN HOUSE MANUFACTURING</div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <div className="py-10 sm:py-14 md:py-24 bg-gradient-to-b from-[#f8f8f8] to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-20">
              <h2 className="text-xs sm:text-sm font-semibold text-[#ffc72c] uppercase tracking-wide mb-2 sm:mb-4">Our Philosophy</h2>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0a2342] sm:text-5xl mb-3 sm:mb-6">
                What Sets Us Apart
              </h3>
              <p className="text-base sm:text-xl text-[#0a2342]/70 leading-relaxed">
                Our unwavering commitment to excellence permeates every aspect of our operation,
                from ingredient selection to exceptional hospitality.
              </p>
            </div>
            <div className="grid max-w-xl grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mx-auto lg:max-w-none">
              {values.map((value, index) => (
                <div key={value.name} className="flex flex-col items-center text-center gap-3">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-[#0a2342] to-[#1d3557] mb-2">
                    <value.icon className="h-6 w-6 text-[#ffc72c]" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-[#0a2342]">{value.name}</h4>
                  <p className="text-[#0a2342]/70 leading-relaxed text-sm sm:text-base">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Premium CTA Section */}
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
              <button className="group bg-[#ffc72c] text-[#0a2342] px-6 py-3 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg font-bold shadow-2xl hover:bg-[#e6b325] transition-all duration-300 transform hover:scale-105 hover:shadow-[#ffc72c]/25">
                <span className="flex items-center gap-2 sm:gap-3">
                  Get Franchise Package
                  <TrophyIcon className="h-5 w-5 sm:h-6 sm:w-6 group-hover:rotate-12 transition-transform" />
                </span>
              </button>
              <button className="text-base sm:text-lg font-semibold text-white hover:text-[#ffc72c] transition-colors duration-300 flex items-center gap-2 border-2 border-white/20 px-6 py-3 sm:px-8 sm:py-5 rounded-xl sm:rounded-2xl hover:border-[#ffc72c]/50">
                Schedule a Call
                <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </button>
            </div>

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
      </div>
    </div>
  );
}
