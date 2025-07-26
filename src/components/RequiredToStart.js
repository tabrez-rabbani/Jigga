"use client";

import Image from 'next/image';

export default function RequiredToStart() {
  return (
    <section className="w-full py-4 bg-white">
      <div className="max-w-full mx-auto px-2">
        <div className="w-full flex flex-col md:flex-row gap-3 mb-6">
          <div className="w-full md:w-1/2">
            <Image
              src="/img/required_to_start.png"
              alt="Required to Start"
              width={900}
              height={450}
              className="w-full h-auto object-contain rounded-lg shadow-lg"
              priority
            />
          </div>
          <div className="w-full md:w-1/2">
            <Image
              src="/img/what_do_you_get.png"
              alt="What Do You Get"
              width={900}
              height={450}
              className="w-full h-auto object-contain rounded-lg shadow-lg"
              priority
            />
          </div>
        </div>
      </div>
      <div className="max-w-full mx-auto px-2 mb-6">
        <div className="w-full flex flex-col lg:flex-row gap-3">
          <div className="w-full lg:w-1/2">
            <Image
              src="/img/support.png"
              alt="Support"
              width={1200}
              height={400}
              className="w-full h-auto max-h-190 object-cover"
              priority
            />
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Timeline</h2>
            <Image
              src="/img/timeline.png"
              alt="Timeline"
              width={1200}
              height={600}
              className="w-full h-auto object-contain rounded-lg shadow-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
} 