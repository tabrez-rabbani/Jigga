import { StarIcon, UsersIcon, TrophyIcon, SparklesIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';

const stats = [
  { id: 1, name: 'Happy Customers', value: '50K+', icon: UsersIcon },
  { id: 2, name: 'Franchise Locations', value: '25+', icon: TrophyIcon },
  { id: 3, name: 'Years of Experience', value: '10+', icon: StarIcon },
  { id: 4, name: 'Menu Items', value: '300+', icon: SparklesIcon },
];

export default function Stats() {
  return (
    <>
      {/* Stats Section */}
      <section className="py-8 sm:py-10 md:py-14 bg-gradient-to-b from-white to-[#f8f8f8]">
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
      </section>

      {/* Brand Strategy Section */}
      <section className="pt-4 pb-8 bg-gradient-to-b from-white to-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0a2342] mb-10 text-center">
            Brand <span className="relative inline-block">
              Strategy
              <span className="absolute left-0 -bottom-1 w-full h-2 bg-gradient-to-r from-[#ffc72c]/30 to-[#1d3557]/10 rounded-full -z-10"></span>
            </span>
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-y-6 md:gap-y-0 md:gap-x-16 mb-10">
            <div className="w-full md:max-w-2xl flex justify-start">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-[#0a2342]/10 bg-white">
                <Image
                  src="/img/brand.png"
                  alt="Brand Strategy Left"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover object-center rounded-2xl"
                />
              </div>
            </div>
            <div className="w-full md:max-w-2xl flex justify-end">
              <div className="hidden md:block relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-[#0a2342]/10 bg-white">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 w-full h-full flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#ffc72c]/20 text-2xl mb-4">⭐</div>
              <div className="font-bold underline text-lg mb-3">1. Unique Product Offering</div>
              <div className="font-semibold mb-2 text-base">A fusion concept of Dabeli & Pizza that creates differentiation in the market.</div>
              <div className="text-sm mb-2">Serving traditional Indian street food with a modern twist.</div>
              <div className="text-sm font-medium">Signature dishes: Special Dabeli Pizza, Loaded Dabeli, Desi Fusion Pizzas.</div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 w-full h-full flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#ffc72c]/20 text-2xl mb-4">⭐</div>
              <div className="font-bold underline text-lg mb-3">2. Target Audience Focus</div>
              <div className="font-semibold mb-2 text-base">Young foodies, college students, families, and working professionals.</div>
              <div className="text-sm mb-2">People who love to enjoy innovative and pocket-friendly food experiences.</div>
              <div className="text-sm font-medium">Social media active individuals who enjoy trying trending foods.</div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 w-full h-full flex flex-col items-center text-center border border-[#0a2342]/10">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#ffc72c]/20 text-2xl mb-4">💡</div>
              <div className="font-bold underline text-lg mb-3">3. Strong Brand Identity</div>
              <div className="font-semibold mb-2 text-base">Vibrant and youthful branding — the logo, colors, interiors, and packaging all tell the same story: fun, fresh, and flavorful.</div>
              <div className="text-sm mb-2">Tagline: &quot;A new flavor of taste, with Jigga!&quot;</div>
              <div className="text-sm font-medium">Focus on consistency across all touchpoints (cafe, delivery, online presence).</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
