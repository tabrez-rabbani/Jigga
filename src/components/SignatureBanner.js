import Image from 'next/image';

export default function SignatureBanner() {
  return (
    <div className="w-full">
      {/* Signature Banner Image */}
      <Image
        src="/img/menu/signature.png"
        alt="Signature Food Item"
        width={1920}
        height={400}
        className="w-full max-w-none block mx-auto mt-12 rounded-xl shadow"
        priority
      />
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
          <span className="block font-extrabold text-2xl sm:text-3xl md:text-4xl text-black drop-shadow-lg underline decoration-4 decoration-white underline-offset-4 text-center mt-2" style={{textShadow:'0 2px 8px #0008'}}>
            Jigga dabeli
          </span>
        </div>
        {/* Right image + name */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <Image
            src="/img/img92.jpg"
            alt="Mango Mastani"
            width={600}
            height={700}
            className="w-full h-auto rounded-xl shadow object-cover"
          />
          <span className="block font-extrabold text-2xl sm:text-3xl md:text-4xl text-black drop-shadow-lg underline decoration-4 decoration-white underline-offset-4 text-center mt-2" style={{textShadow:'0 2px 8px #0008'}}>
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
      {/* Menu Banner Images at the bottom */}
      <div className="mt-12 sm:mt-16 lg:mt-20">
        <Image
          src="/img/menu/menuimg.png"
          alt="Menu Banner"
          width={1920}
          height={500}
          className="w-full max-w-none rounded-xl shadow mb-6"
        />
        <Image
          src="/img/menu/menuimg2.png"
          alt="Menu Banner 2"
          width={1600}
          height={400}
          className="w-full max-w-5xl mx-auto rounded-xl shadow mb-10"
        />
      </div>
    </div>
  );
} 