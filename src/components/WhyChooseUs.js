"use client";

export default function WhyChooseUs() {
  const features = [
    { title: "CHEF LESS MODEL", subtitle: "Easy to operate" },
    { title: "50% to 60%", subtitle: "AVERAGE GROSS PROFIT" },
    { title: "0% WASTAGE", subtitle: "" },
    { title: "TECH ENABLED", subtitle: "" },
    { title: "QUICKEST ROI", subtitle: "ROI – 18 to 20 Months" },
    { title: "LOW INVESTMENT", subtitle: "" },
    { title: "NO USE OF GAS", subtitle: "" },
    { title: "LOW RISK MANAGEMENT", subtitle: "" },
  ];

  return (
    <section className="w-full py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-white via-[#fefefe] to-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-[#0a2342] mb-3 sm:mb-4 tracking-tight">
            Why Choose Us
          </h2>
          <div className="w-20 sm:w-24 h-0.5 sm:h-1 bg-gradient-to-r from-[#ffc72c] to-[#e6b325] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-[#fefefe] p-3 sm:p-6 border border-gray-100/50 hover:border-[#ffc72c]/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              {/* Subtle background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ffc72c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Icon */}
              <div className="relative z-10 flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#ffc72c]/10 to-[#e6b325]/10 mb-2 sm:mb-4 group-hover:scale-105 transition-transform duration-300">
                <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#ffc72c] to-[#e6b325] flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-[#0a2342] mb-1 sm:mb-2 tracking-wide group-hover:text-[#1d3557] transition-colors duration-300 leading-tight">
                  {feature.title}
                </h3>
                {feature.subtitle && (
                  <p className="text-xs text-gray-600 font-medium leading-tight">
                    {feature.subtitle}
                  </p>
                )}
              </div>

              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#ffc72c] to-[#e6b325] group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 