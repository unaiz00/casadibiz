import Image from "next/image";

export function AboutHero() {
  return (
    <section className="relative w-full bg-[#2B120C] overflow-hidden text-[#FAF8F5]">
      {/* 1. Full-Width Background Image */}
      {/* Desktop & Tablet Panoramic Image (Seamless wide photograph with products on right) */}
      <div className="hidden sm:block absolute inset-0 w-full h-full select-none pointer-events-none z-0">
        <Image
          src="/assets/hero/herof1-panoramic.webp"
          alt="Bespoke luxury packaging product collection by Casa Di Biz"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-center"
        />
      </div>

      {/* Mobile Optimized Hero Image */}
      <div className="block sm:hidden absolute inset-0 w-full h-full select-none pointer-events-none z-0">
        <Image
          src="/assets/hero/herof1-mobile.webp"
          alt="Bespoke luxury packaging product collection by Casa Di Biz"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>

      {/* 2. Subtle Dark Gradient Overlay on the Left for Optimal Headline Legibility */}
      <div
        className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#2B120C]/85 via-[#2B120C]/35 to-transparent w-full sm:max-w-[58%] md:max-w-[52%] lg:max-w-[48%] pointer-events-none z-1"
        aria-hidden="true"
      />
      <div
        className="block sm:hidden absolute inset-0 bg-gradient-to-b from-[#2B120C]/90 via-[#2B120C]/40 to-transparent pointer-events-none z-1"
        aria-hidden="true"
      />

      {/* 3. Hero Content Container — Desktop Height ~360–390px */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 h-[440px] sm:h-[360px] md:h-[370px] lg:h-[380px] xl:h-[390px] flex flex-col justify-start sm:justify-center pt-10 sm:pt-0">
        {/* Left-Aligned Text Content (Max Width ~48%) */}
        <div className="w-full sm:max-w-[50%] md:max-w-[48%] lg:max-w-[46%] text-left">
          {/* Small Label */}
          <span className="text-[#C7A86A] text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold mb-2 sm:mb-2.5 block">
            ABOUT US
          </span>

          {/* Main Headline */}
          <h1 className="font-display font-serif text-[26px] xs:text-[28px] sm:text-[32px] md:text-[34px] lg:text-[38px] xl:text-[40px] leading-[1.15] tracking-tight text-[#FAF8F5] font-normal mb-3 sm:mb-3.5">
            Packaging That Reflects the Value of{" "}
            <span className="italic text-[#C7A86A] font-serif">
              Your Brand.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="font-sans text-[13.5px] sm:text-[14px] lg:text-[14.5px] text-[#FAF8F5]/85 font-light leading-relaxed max-w-[420px]">
            Based in Dubai, serving brands across the UAE and GCC.
          </p>
        </div>
      </div>
    </section>
  );
}
