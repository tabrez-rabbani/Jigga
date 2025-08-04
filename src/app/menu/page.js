import Image from 'next/image';

export default function MenuPage() {
  return (
    <div className="min-h-screen w-full bg-white mt-12 sm:mt-16 py-6 px-1 sm:px-2 lg:px-4">
      {/* Custom Menu Banner */}
      <div className="mt-12 sm:mt-16 lg:mt-20 mb-10">
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 relative overflow-hidden border border-gray-200">
          {/* Main Content */}
          <div className="relative z-10">
            {/* Top Section */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6">
              <div className="bg-gray-100 rounded-xl px-4 py-3 shadow-lg border-2 border-black text-center sm:text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-black">Our Menu</h2>
              </div>
              <div className="bg-gray-100 rounded-xl px-4 py-3 shadow-lg border-l-4 border-r-4 border-green-700 text-center sm:text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-black">Wide variety under one roof</h2>
              </div>
            </div>

            {/* Bottom Section - Food Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-100 rounded-xl p-4 shadow-lg border-2 border-dashed border-black relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                </div>
                <h3 className="text-lg font-bold text-black text-center mt-2">Indian Street Food</h3>
              </div>

              <div className="bg-gray-100 rounded-xl p-4 shadow-lg border-2 border-dashed border-black relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                </div>
                <h3 className="text-lg font-bold text-black text-center mt-2">Pizza & burger<br />Fastfood flavours</h3>
              </div>

              <div className="bg-gray-100 rounded-xl p-4 shadow-lg border-2 border-dashed border-black relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                </div>
                <h3 className="text-lg font-bold text-black text-center mt-2">UDUPI Food</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full max-w-none mx-auto relative mt-8 sm:mt-12">
        {/* Overlapping Top Images */}
        <div className="flex justify-center gap-4 sm:gap-8 md:gap-12 mb-[-32px] sm:mb-[-48px] z-20 relative flex-wrap sm:flex-nowrap mt-16 sm:mt-20 lg:mt-24 xl:mt-28">
          <Image src="/img/logo.jpg" alt="Jigga Logo" width={80} height={80} className="rounded-2xl shadow-lg bg-white p-2 z-30 w-[70px] h-[70px] sm:w-[110px] sm:h-[110px]" />
          <Image src="/img/menu/food_16.png" alt="Dabeli" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/pizza.jpg" alt="Pizza" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/Pav-bhaji.jpg" alt="Indian" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/sandwitch.png" alt="Sandwich" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/coffee.jpeg" alt="Coffee" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/ice_cream.png" alt="Ice Cream" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/desert.png" alt="Shake" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/burger.jpg" alt="Burger" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
        </div>
        {/* Main Menu Card - 4 Columns */}
        <div className="bg-white/95 rounded-2xl shadow-2xl p-2 sm:p-4 pt-16 sm:pt-20 mt-0 flex flex-col lg:flex-row gap-4 lg:gap-0 overflow-x-auto w-full">
          {/* 1st Column: Dabeli */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] pr-0 sm:pr-2 lg:pr-4 mb-4 lg:mb-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Dabeli</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm mb-4 min-w-[340px]">
                <thead>
                  <tr className="text-[#1d3557]">
                    <th className="font-semibold text-left px-2">&nbsp;</th>
                    <th className="font-semibold text-center px-4">Mini</th>
                    <th className="font-semibold text-center px-4">Jumbo</th>
                    <th className="font-semibold text-center px-4">Wheat Bun</th>
                  </tr>
                </thead>
                <tbody className="text-[#0a2342]/90">
                  <tr><td className="px-2">Jigga Special Dabeli</td><td className="text-center px-4">-</td><td className="text-center px-4">65</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Butter Dabeli (Amul)</td><td className="text-center px-4">40</td><td className="text-center px-4">55</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Jigga Spl. (Mini)</td><td className="text-center px-4">60</td><td className="text-center px-4">-</td><td className="text-center px-4">-</td></tr>
                  <tr><td className="px-2">Jigga Spl. Cheese Tandoor</td><td className="text-center px-4">-</td><td className="text-center px-4">120</td><td className="text-center px-4">130</td></tr>
                  <tr><td className="px-2">Jigga Spl. Paneer Dabeli</td><td className="text-center px-4">-</td><td className="text-center px-4">170</td><td className="text-center px-4">180</td></tr>
                  <tr><td className="px-2">Jumbo King Dabeli</td><td className="text-center px-4">-</td><td className="text-center px-4">55</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Big B. Dabeli</td><td className="text-center px-4">-</td><td className="text-center px-4">60</td><td className="text-center px-4">70</td></tr>
                  <tr><td className="px-2">Dryfruit Spl.</td><td className="text-center px-4">60</td><td className="text-center px-4">70</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Fresh Fruit Spl. Dabeli</td><td className="text-center px-4">55</td><td className="text-center px-4">65</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Children Spl. Dabeli</td><td className="text-center px-4">45</td><td className="text-center px-4">60</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Yummy Cheese</td><td className="text-center px-4">-</td><td className="text-center px-4">65</td><td className="text-center px-4">85</td></tr>
                  <tr><td className="px-2">Jain Spl.</td><td className="text-center px-4">45</td><td className="text-center px-4">65</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Jain Cheese Spl.</td><td className="text-center px-4">60</td><td className="text-center px-4">70</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Delicious Chocolate</td><td className="text-center px-4">45</td><td className="text-center px-4">70</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Sweet Corn Spl.</td><td className="text-center px-4">45</td><td className="text-center px-4">60</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Yummy Mayonnaise</td><td className="text-center px-4">45</td><td className="text-center px-4">65</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Spl. Cocktail</td><td className="text-center px-4">60</td><td className="text-center px-4">70</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Rajasthani Ghee</td><td className="text-center px-4">55</td><td className="text-center px-4">65</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Fresh Pineapple</td><td className="text-center px-4">45</td><td className="text-center px-4">60</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Sweet Strawberry</td><td className="text-center px-4">45</td><td className="text-center px-4">60</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Red Spl. Rose</td><td className="text-center px-4">45</td><td className="text-center px-4">65</td><td className="text-center px-4">80</td></tr>
                  <tr><td className="px-2">Mango King</td><td className="text-center px-4">45</td><td className="text-center px-4">60</td><td className="text-center px-4">65</td></tr>
                  <tr><td className="px-2">Gulkand Spl. Dabeli</td><td className="text-center px-4">45</td><td className="text-center px-4">60</td><td className="text-center px-4">65</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#7bb661] mx-2" />
          {/* 2nd Column: Nuggets, French fries, Momos, Maggi */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] px-0 sm:px-2 lg:px-4 mb-4 lg:mb-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Nuggets</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Veg. Fingers</span><span>120</span></li>
              <li className="flex justify-between"><span>Chilli-Garlic Bites</span><span>120</span></li>
              <li className="flex justify-between"><span>Cheese Corn Nuggets</span><span>129</span></li>
            </ul>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">French fries</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm mb-4 min-w-[260px]">
                <thead>
                  <tr className="text-[#1d3557]">
                    <th className="font-semibold text-left">&nbsp;</th>
                    <th className="font-semibold">Half</th>
                    <th className="font-semibold">Full</th>
                  </tr>
                </thead>
                <tbody className="text-[#0a2342]/90">
                  <tr><td>Salted French Fries</td><td>90</td><td>120</td></tr>
                  <tr><td>Peri Peri Fries</td><td>105</td><td>130</td></tr>
                  <tr><td>Liquid Cheese Fries</td><td>130</td><td>165</td></tr>
                  <tr><td>Double Cheese Fries</td><td>130</td><td>165</td></tr>
                  <tr><td>Jigga Spl. Fries</td><td>165</td><td>190</td></tr>
                  <tr><td>Masala French Fries</td><td>119</td><td>155</td></tr>
                  <tr><td>Masala Peri Peri Fries</td><td>130</td><td>180</td></tr>
                  <tr><td>Double Cheese Masala Fries</td><td>180</td><td>230</td></tr>
                  <tr><td>Jigga Spl. Masala Fries</td><td>195</td><td>260</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Momos</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm mb-4 min-w-[260px]">
                <thead>
                  <tr className="text-[#1d3557]">
                    <th className="font-semibold text-left px-2">&nbsp;</th>
                    <th className="font-semibold text-center px-4">Steam</th>
                    <th className="font-semibold text-center px-4">Fry</th>
                  </tr>
                </thead>
                <tbody className="text-[#0a2342]/90">
                  <tr><td className="px-2">Mix veg.momos</td><td className="text-center px-4">145</td><td className="text-center px-4">155</td></tr>
                  <tr><td className="px-2">Paneer momos</td><td className="text-center px-4">155</td><td className="text-center px-4">170</td></tr>
                  <tr><td className="px-2">Cheese Corn momos</td><td className="text-center px-4">170</td><td className="text-center px-4">195</td></tr>
                  <tr><td className="px-2">Jigga Spl.momos</td><td className="text-center px-4">180</td><td className="text-center px-4">210</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Maggi</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Regular Maggi</span><span>80</span></li>
              <li className="flex justify-between"><span>Masala Maggi</span><span>90</span></li>
              <li className="flex justify-between"><span>Cheese Maggi</span><span>120</span></li>
              <li className="flex justify-between"><span>Jigga Spl. Maggi</span><span>155</span></li>
              <li className="flex justify-between"><span>Vegetable Spl. Jumbo</span><span>170</span></li>
              <li className="flex justify-between"><span>Maggi</span><span>--</span></li>
            </ul>
          </div>
          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#7bb661] mx-2" />
          {/* 3rd Column: Frankie Roll, Pasta, 2 card, Cone Dabeli */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] px-0 sm:px-2 lg:px-4 mb-4 lg:mb-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Frankie Roll</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Veg.Frankie Roll</span><span>145</span></li>
              <li className="flex justify-between"><span>Veg.Cheese Frankie Roll</span><span>165</span></li>
              <li className="flex justify-between"><span>veg.Cheese Tandoor Frankie Roll</span><span>185</span></li>
              <li className="flex justify-between"><span>Paneer Frankie Roll</span><span>170</span></li>
              <li className="flex justify-between"><span>Paneer Cheese Frankie Roll</span><span>190</span></li>
              <li className="flex justify-between"><span>jigga Spl.Cheese Tandoor Frankie Roll</span><span>210</span></li>
            </ul>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Pasta</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Red Pasta</span><span>195</span></li>
              <li className="flex justify-between"><span>Red Cheese Pasta</span><span>220</span></li>
              <li className="flex justify-between"><span>White Pasta</span><span>195</span></li>
              <li className="flex justify-between"><span>White Cheese Pasta</span><span>210</span></li>
            </ul>
            {/* Mini Combo */}
            <div className="bg-[#e6f9c8] rounded-xl p-2 mt-4 mb-3 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Mini combo</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl. Dabeli</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Peri peri French Fries</div>
              <div className="text-[#1d3557] font-semibold mb-1">Cold Coffee</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">250</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">210</span>
              </div>
            </div>
            {/* Special Combo */}
            <div className="bg-[#e6f9c8] rounded-xl p-2 mb-3 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Special.Combo</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl.Burger</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl.French Fries</div>
              <div className="text-[#1d3557] font-semibold mb-1">Chocolate cold Coffee</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">350</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">325</span>
              </div>
            </div>
            {/* Cone Dabeli */}
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Cone Dabeli</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Yummy Mayonnaise Cone</span><span>80</span></li>
              <li className="flex justify-between"><span>Chocolate Cheese Cone</span><span>80</span></li>
              <li className="flex justify-between"><span>Yummy Cheese Cone</span><span>95</span></li>
              <li className="flex justify-between"><span>jigga Spl. Cone</span><span>105</span></li>
              <li className="flex justify-between"><span>Jigga spl. Tandoor Cone</span><span>130</span></li>
            </ul>
          </div>
          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#7bb661] mx-2" />
          {/* 4th Column: Burger, Pavbhaji, Cad-B */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] pl-0 sm:pl-2 lg:pl-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">burger</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm mb-4 min-w-[260px]">
                <thead>
                  <tr className="text-[#1d3557]">
                    <th className="font-semibold text-left px-2">&nbsp;</th>
                    <th className="font-semibold text-center px-4">Jumbo</th>
                    <th className="font-semibold text-center px-4">Wheat Bun</th>
                  </tr>
                </thead>
                <tbody className="text-[#0a2342]/90">
                  <tr><td className="px-2">Aaloo Tikki</td><td className="text-center px-4">80</td><td className="text-center px-4">90</td></tr>
                  <tr><td className="px-2">Cheese Aaloo Tikki</td><td className="text-center px-4">90</td><td className="text-center px-4">100</td></tr>
                  <tr><td className="px-2">Jigga Spl. Tikki</td><td className="text-center px-4">120</td><td className="text-center px-4">130</td></tr>
                  <tr><td className="px-2">Veg. Burger</td><td className="text-center px-4">90</td><td className="text-center px-4">100</td></tr>
                  <tr><td className="px-2">Veg. Cheese Burger</td><td className="text-center px-4">105</td><td className="text-center px-4">115</td></tr>
                  <tr><td className="px-2">Jigga Spl. Burger</td><td className="text-center px-4">130</td><td className="text-center px-4">140</td></tr>
                  <tr><td className="px-2">Veg. Ch. Tandoor Burger</td><td className="text-center px-4">195</td><td className="text-center px-4">205</td></tr>
                  <tr><td className="px-2">Chilli hub Burger</td><td className="text-center px-4">90</td><td className="text-center px-4">100</td></tr>
                  <tr><td className="px-2">Chilli hub Cheese Burger</td><td className="text-center px-4">105</td><td className="text-center px-4">115</td></tr>
                  <tr><td className="px-2">Jigga Spl. Chilli Burger</td><td className="text-center px-4">130</td><td className="text-center px-4">140</td></tr>
                  <tr><td className="px-2">Jigga Spl. Chilli Tandoor Burger</td><td className="text-center px-4">195</td><td className="text-center px-4">205</td></tr>
                  <tr><td className="px-2">Paneer Cheese Burger</td><td className="text-center px-4">210</td><td className="text-center px-4">220</td></tr>
                  <tr><td className="px-2">Jigga Spl. Paneer Burger</td><td className="text-center px-4">220</td><td className="text-center px-4">230</td></tr>
                  <tr><td className="px-2">Paneer Tandoor Burger</td><td className="text-center px-4">260</td><td className="text-center px-4">270</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Pavbhaji</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Pav bhaji</span><span>120</span></li>
              <li className="flex justify-between"><span>Cheese pav bhaji</span><span>145</span></li>
              <li className="flex justify-between"><span>jigga Spl. Pavbhaji</span><span>175</span></li>
            </ul>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Cad-B</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Chocolate Cad-B</span><span>129</span></li>
              <li className="flex justify-between"><span>Jumbo Chocolate Cad-B</span><span>195</span></li>
              <li className="flex justify-between"><span>Vanila Cad-B</span><span>145</span></li>
              <li className="flex justify-between"><span>jigga Spl.Mix</span><span>130</span></li>
              <li className="flex justify-between"><span>Mango Spl. Cad-B</span><span>145</span></li>
              <li className="flex justify-between"><span>Sitafal Spl.Cad-B</span><span>160</span></li>
            </ul>
          </div>
        </div>
      </div>
      {/* New Menu Section (from new screenshot) */}
      <div className="w-full max-w-none mx-auto relative mt-12 sm:mt-16">
        {/* Overlapping Top Images (reuse or skip for new section) */}
        <div className="flex justify-center gap-4 sm:gap-8 md:gap-12 mb-[-32px] sm:mb-[-48px] z-20 relative flex-wrap sm:flex-nowrap mt-16 sm:mt-20 lg:mt-24 xl:mt-28">
          <Image src="/img/logo.jpg" alt="Jigga Logo" width={80} height={80} className="rounded-2xl shadow-lg bg-white p-2 z-30 w-[70px] h-[70px] sm:w-[110px] sm:h-[110px]" />
          <Image src="/img/menu/food_16.png" alt="Pizza" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/pizza.jpg" alt="Pizza" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/sandwitch.png" alt="Sandwich" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/coffee.jpeg" alt="Coffee" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/ice_cream.png" alt="Ice Cream" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/desert.png" alt="Shake" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
          <Image src="/img/menu/burger.jpg" alt="Burger" width={60} height={60} className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] aspect-square rounded-full border-4 border-[#7bb661] object-cover bg-white shadow-md -mt-4 sm:-mt-6" />
        </div>
        <div className="bg-white/95 rounded-2xl shadow-2xl p-2 sm:p-4 pt-16 sm:pt-20 mt-0 flex flex-col lg:flex-row gap-4 lg:gap-0 overflow-x-auto w-full">
          {/* 1st Column: Pizza */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] pr-0 sm:pr-2 lg:pr-4 mb-4 lg:mb-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Pizza</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm mb-4 min-w-[340px]">
                <thead>
                  <tr className="text-[#1d3557]">
                    <th className="font-semibold text-left px-2">&nbsp;</th>
                    <th className="font-semibold text-center px-4">Small</th>
                    <th className="font-semibold text-center px-4">Medium</th>
                    <th className="font-semibold text-center px-4">Big</th>
                  </tr>
                </thead>
                <tbody className="text-[#0a2342]/90">
                  <tr><td className="px-2">Veg.Cheese Pizza</td><td className="text-center px-4">170</td><td className="text-center px-4">210</td><td className="text-center px-4">340</td></tr>
                  <tr><td className="px-2">Sweet Corn + Veg. Cheese Pizza</td><td className="text-center px-4">195</td><td className="text-center px-4">220</td><td className="text-center px-4">350</td></tr>
                  <tr><td className="px-2">Baby Corn + Veg. Cheese Pizza</td><td className="text-center px-4">195</td><td className="text-center px-4">220</td><td className="text-center px-4">350</td></tr>
                  <tr><td className="px-2">Mushroom + Veg. + Corn Cheese Pizza</td><td className="text-center px-4">220</td><td className="text-center px-4">250</td><td className="text-center px-4">390</td></tr>
                  <tr><td className="px-2">Paneer Yummy Cheese Pizza</td><td className="text-center px-4">220</td><td className="text-center px-4">260</td><td className="text-center px-4">390</td></tr>
                  <tr><td className="px-2">Chocolate Cheese Pizza</td><td className="text-center px-4">195</td><td className="text-center px-4">265</td><td className="text-center px-4">350</td></tr>
                  <tr><td className="px-2">Mix Loaded Cheese Pizza</td><td className="text-center px-4">235</td><td className="text-center px-4">285</td><td className="text-center px-4">415</td></tr>
                  <tr><td className="px-2">Jain veg. Cheese Pizza</td><td className="text-center px-4">180</td><td className="text-center px-4">235</td><td className="text-center px-4">350</td></tr>
                  <tr><td className="px-2">Jain Cheese Burst Pizza</td><td className="text-center px-4">260</td><td className="text-center px-4">310</td><td className="text-center px-4">440</td></tr>
                  <tr><td className="px-2">Yummy Cheese Pizza</td><td className="text-center px-4">195</td><td className="text-center px-4">240</td><td className="text-center px-4">380</td></tr>
                  <tr><td className="px-2">Italian Yummy Cheese Pizza</td><td className="text-center px-4">285</td><td className="text-center px-4">390</td><td className="text-center px-4">520</td></tr>
                  <tr><td className="px-2">Jigga Spl. Tandoor Ch. Burst Pizza</td><td className="text-center px-4">305</td><td className="text-center px-4">490</td><td className="text-center px-4">610</td></tr>
                  <tr><td className="px-2">Jigga Cheese Burst Punjabi Tadka</td><td className="text-center px-4">325</td><td className="text-center px-4">495</td><td className="text-center px-4">640</td></tr>
                  <tr><td className="px-2">Jigga Spl.Cheese pizza</td><td className="text-center px-4">285</td><td className="text-center px-4">350</td><td className="text-center px-4">470</td></tr>
                  <tr><td className="px-2">Dryfruit Harbhole Spl.Cheese Pizza</td><td className="text-center px-4">310</td><td className="text-center px-4">450</td><td className="text-center px-4">590</td></tr>
                  <tr><td className="px-2">Pasta Cheese Pizza</td><td className="text-center px-4">180</td><td className="text-center px-4">220</td><td className="text-center px-4">350</td></tr>
                  <tr><td className="px-2">Margherita Pizza</td><td className="text-center px-4">180</td><td className="text-center px-4">220</td><td className="text-center px-4">350</td></tr>
                  <tr><td className="px-2">Extra Cheese</td><td className="text-center px-4">65</td><td className="text-center px-4">90</td><td className="text-center px-4">120</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#7bb661] mx-2" />
          {/* 2nd Column: Cold Coffee, Milkshake, Mastani */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] px-0 sm:px-2 lg:px-4 mb-4 lg:mb-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Cold Coffee</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm mb-4 min-w-[260px]">
                <thead>
                  <tr className="text-[#1d3557]">
                    <th className="font-semibold text-left px-2">&nbsp;</th>
                    <th className="font-semibold text-center px-4">Regular</th>
                    <th className="font-semibold text-center px-4">Jumbo</th>
                  </tr>
                </thead>
                <tbody className="text-[#0a2342]/90">
                  <tr><td className="px-2">Regular Cold Coffee</td><td className="text-center px-4">80</td><td className="text-center px-4">105</td></tr>
                  <tr><td className="px-2">Chocolate Cold Coffee</td><td className="text-center px-4">90</td><td className="text-center px-4">120</td></tr>
                  <tr><td className="px-2">Chocolate (CF)+Ice-Cream</td><td className="text-center px-4">105</td><td className="text-center px-4">145</td></tr>
                  <tr><td className="px-2">Chocolate (CF)+Chocochips/Crush</td><td className="text-center px-4">120</td><td className="text-center px-4">145</td></tr>
                  <tr><td className="px-2">Hazelnut Cold Coffee</td><td className="text-center px-4">170</td><td className="text-center px-4">-</td></tr>
                  <tr><td className="px-2">Caramel Cold Coffee</td><td className="text-center px-4">170</td><td className="text-center px-4">-</td></tr>
                  <tr><td className="px-2">IASH Cream Cold Coffee</td><td className="text-center px-4">170</td><td className="text-center px-4">-</td></tr>
                  <tr><td className="px-2">Butterscotch Cold coffee</td><td className="text-center px-4">129</td><td className="text-center px-4">-</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Milkshake</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Apple + Butterscotch</span><span>130</span></li>
              <li className="flex justify-between"><span>Apple + Ice-Cream</span><span>145</span></li>
              <li className="flex justify-between"><span>Mango king</span><span>130</span></li>
              <li className="flex justify-between"><span>Mango + Ice-Cream</span><span>145</span></li>
              <li className="flex justify-between"><span>Sweet Strawberry</span><span>120</span></li>
              <li className="flex justify-between"><span>Strawberry + Ice-Cream</span><span>145</span></li>
              <li className="flex justify-between"><span>Fresh Sitafal</span><span>155</span></li>
              <li className="flex justify-between"><span>Jigga Spl. Sitafal</span><span>155</span></li>
              <li className="flex justify-between"><span>Crunchy Oreo Milkshake</span><span>150</span></li>
              <li className="flex justify-between"><span>Oreo + Ice-Cream</span><span>170</span></li>
              <li className="flex justify-between"><span>Spl. Coctail</span><span>210</span></li>
              <li className="flex justify-between"><span>kitkat Milkshake</span><span>210</span></li>
              <li className="flex justify-between"><span>Kitkat + Ice-Cream</span><span>235</span></li>
              <li className="flex justify-between"><span>Kitkat + Oreo</span><span>210</span></li>
              <li className="flex justify-between"><span>jigga Big Mix</span><span>275</span></li>
            </ul>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Mastani</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Jigga Spl. Mastani</span><span>155</span></li>
              <li className="flex justify-between"><span>Mango dryfruit Mastani</span><span>170</span></li>
              <li className="flex justify-between"><span>Butterscotch Mastani</span><span>170</span></li>
              <li className="flex justify-between"><span>Butterscotch Dryfruit Mastani</span><span>155</span></li>
              <li className="flex justify-between"><span>Mango Coctail Mastani</span><span>155</span></li>
              <li className="flex justify-between"><span>Butterscotch Coctail Mastani</span><span>145</span></li>
              <li className="flex justify-between"><span>Peshwai Mastani</span><span>145</span></li>
              <li className="flex justify-between"><span>Mango Spl. Mastani</span><span>155</span></li>
              <li className="flex justify-between"><span>Sitafsl Spl. Mastani</span><span>170</span></li>
            </ul>
          </div>
          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#7bb661] mx-2" />
          {/* 3rd Column: Hot Coffee, Mocktail */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] px-0 sm:px-2 lg:px-4 mb-4 lg:mb-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Hot Coffee</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Regular Hot Coffee</span><span>40</span></li>
              <li className="flex justify-between"><span>Couple Hot Coffee</span><span>65</span></li>
              <li className="flex justify-between"><span>Chocolate Hot Coffee</span><span>105</span></li>
              <li className="flex justify-between"><span>Couple Chocolate Hot Coffee</span><span>150</span></li>
              <li className="flex justify-between"><span>Hot Chocolate Coffee</span><span>65</span></li>
              <li className="flex justify-between"><span>HAZELNUT Hot Coffee</span><span>80</span></li>
              <li className="flex justify-between"><span>CARAMAL Hot Coffee</span><span>80</span></li>
              <li className="flex justify-between"><span>IRISH Ice Cream Hot Coffee</span><span>130</span></li>
              <li className="flex justify-between"><span>jigga Spl. Hot Coffee</span><span>65</span></li>
              <li className="flex justify-between"><span>Extra Biscuit</span><span>15</span></li>
            </ul>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Mocktail</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Watermelon Mocktail</span><span>130</span></li>
              <li className="flex justify-between"><span>Lemon grass & Ginger</span><span>130</span></li>
              <li className="flex justify-between"><span>Green Apple Mocktail</span><span>130</span></li>
              <li className="flex justify-between"><span>Blue berry Mocktail</span><span>130</span></li>
              <li className="flex justify-between"><span>Mojito Mint Mocktail</span><span>130</span></li>
              <li className="flex justify-between"><span>Pina Colada Mocktail</span><span>130</span></li>
              <li className="flex justify-between"><span>HAZELNUT Mocktail</span><span>130</span></li>
              <li className="flex justify-between"><span>Caramel Mocktail</span><span>195</span></li>
              <li className="flex justify-between"><span>PRISH Cream Moctail</span><span>195</span></li>
            </ul>
            <h2 className="text-lg sm:text-xl font-bold text-[#0a2342] bg-[#b6e388] px-2 sm:px-3 py-1 rounded mb-2 inline-block shadow-sm tracking-wide border border-[#7bb661]">Mocktail</h2>
            <ul className="mb-4 text-[#0a2342]/90 text-xs sm:text-sm">
              <li className="flex justify-between"><span>Sprite</span><span>30</span></li>
              <li className="flex justify-between"><span>Co-Cola</span><span>30</span></li>
              <li className="flex justify-between"><span>Thums-up</span><span>30</span></li>
              <li className="flex justify-between"><span>Limca</span><span>30</span></li>
              <li className="flex justify-between"><span>Slice</span><span>30</span></li>
              <li className="flex justify-between"><span>Vanilla Ice - Cream</span><span>40</span></li>
              <li className="flex justify-between"><span>Chocolate/Mango Ice - Cream</span><span>65</span></li>
            </ul>
          </div>
          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#7bb661] mx-2" />
          {/* 4th Column: Combos */}
          <div className="flex-1 min-w-[180px] sm:min-w-[220px] pl-0 sm:pl-2 lg:pl-4 flex flex-col gap-3">
            {/* Each combo as a green card */}
            <div className="bg-[#e6f9c8] rounded-xl p-2 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Regular Combo (A)</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Sweet Corn + Veg. Cheese Pizza (M)</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Peri - Peri French Fries</div>
              <div className="text-[#1d3557] font-semibold mb-1">Coke / Cold Coffee</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">390</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">339</span>
              </div>
            </div>
            <div className="bg-[#e6f9c8] rounded-xl p-2 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Mini Combo (A)</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jumbo Amul Dabeli</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Chocolate Cold Coffee</div>
              <div className="text-[#1d3557] font-semibold mb-1">Salted Fries</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">225</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">209</span>
              </div>
            </div>
            <div className="bg-[#e6f9c8] rounded-xl p-2 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Special Combo (A)</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl. Pizza (Med)</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl. Fries</div>
              <div className="text-[#1d3557] font-semibold mb-1">Coke / Cold Coffee</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">545</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">499</span>
              </div>
            </div>
            <div className="bg-[#e6f9c8] rounded-xl p-2 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Regular Combo (B)</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl. Burger</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Jigga Spl. Dabeli</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Peri - Peri Fries</div>
              <div className="text-[#1d3557] font-semibold mb-1">Chocolate / Cold</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">365</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">325</span>
              </div>
            </div>
            <div className="bg-[#e6f9c8] rounded-xl p-2 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Mini Combo (B)</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Spl. Cheese Tandoor Burst Pizza (S)</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Peri-Peri Fries</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Cold Coffee / Hot Coffee</div>
              <div className="text-[#1d3557] font-semibold mb-1">Coke</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">535</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">469</span>
              </div>
            </div>
            <div className="bg-[#e6f9c8] rounded-xl p-2 flex flex-col items-center shadow border-2 border-[#7bb661] text-xs sm:text-base">
              <h2 className="text-lg font-bold text-[#0a2342] mb-1 underline">Special Combo (B)</h2>
              <div className="text-[#1d3557] font-semibold mb-0.5">Spl. Cheese Tandoor Burst Pizza (S)</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Peri-Peri Fries</div>
              <div className="text-[#1d3557] font-semibold mb-0.5">Cold Coffee / Hot Coffee</div>
              <div className="text-[#1d3557] font-semibold mb-1">Coke / Milkshake /Cold Coffee</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0a2342] line-through">649</span>
                <span className="text-3xl font-extrabold text-[#7bb661]">599</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Simple Heading */}
      <div className="w-full max-w-none mx-auto mt-12 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 border border-gray-200">
          <h2 className="text-3xl sm:text-4xl font-bold text-black text-center">Signature Food Item</h2>
        </div>
      </div>
      {/* Two images below signature banner */}
      <div className="max-w-6xl mx-auto mt-8 flex flex-col md:flex-row gap-6 md:gap-8 px-2">
        {/* Left image + name */}
        <div className="flex flex-col items-center w-full md:w-2/3">
          <Image
            src="/img/img90.jpg"
            alt="Dabeli Signature"
            width={1200}
            height={700}
            className="w-full h-auto rounded-xl shadow object-contain bg-white"
          />
          <span className="block font-extrabold text-2xl sm:text-3xl md:text-4xl text-black drop-shadow-lg underline decoration-4 decoration-white underline-offset-4 text-center mt-2" style={{ textShadow: '0 2px 8px #0008' }}>
            Jigga dabeli
          </span>
        </div>
        {/* Right image + name */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <Image
            src="/img/img93.jpg"
            alt="Mango Mastani"
            width={600}
            height={700}
            className="w-full h-auto rounded-xl shadow object-cover"
          />
          <span className="block font-extrabold text-2xl sm:text-3xl md:text-4xl text-black drop-shadow-lg underline decoration-4 decoration-white underline-offset-4 text-center mt-2" style={{ textShadow: '0 2px 8px #0008' }}>
            Mango mastani
          </span>
        </div>
      </div>
      {/* Bottom slim card with Jigga Dabeli text */}
      <div className="max-w-6xl w-full mx-auto mt-10 mb-8 px-8 py-5 rounded-2xl shadow-2xl bg-gradient-to-b from-white/90 to-[#f8f8f8]/90 border border-[#e6e6e6] backdrop-blur flex flex-col items-center">
        <div className="text-xl sm:text-2xl font-semibold text-[#0a2342] text-center space-y-1">
          <div>Jigga Dabeli – A spicy-sweet explosion wrapped in buttery pav!</div>
          <div>One bite of Jigga Dabeli, and you’re hooked for life!</div>
          <div>Street-style soul, signature Jigga flavor – this isn’t just Dabeli, it’s an emotion!”</div>
        </div>
      </div>
    </div>
  );
}
