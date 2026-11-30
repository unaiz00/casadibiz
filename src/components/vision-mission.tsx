export function VisionMission() {
  return (
    <section className="bg-[#FAF8F5] pt-8 sm:pt-9 lg:pt-10 pb-4 sm:pb-5 lg:pb-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[40fr_29fr_31fr] items-start gap-6 sm:gap-8 lg:gap-12 xl:gap-16">
          {/* Left Column: Main Brand Headline */}
          <div>
            <h2
              className="font-display font-serif text-3xl xs:text-[34px] sm:text-4xl lg:text-[40px] xl:text-[42px] text-[#0F2744] leading-[1.18] tracking-tight font-normal max-w-[440px]"
              style={{ fontWeight: 400, color: "#0F2744" }}
            >
              Crafting Packaging That Defines Luxury.
            </h2>
          </div>

          {/* Middle Column: Our Vision */}
          <div className="flex flex-col">
            <h3
              className="text-lg sm:text-[19px] lg:text-[20px] text-[#0F2744] tracking-[-0.01em] mb-2 sm:mb-2.5"
              style={{
                fontFamily: "var(--font-manrope), ui-sans-serif, system-ui, sans-serif",
                fontWeight: 600,
                color: "#0F2744",
              }}
            >
              Our Vision
            </h3>
            <p
              className="text-[14px] sm:text-[14.5px] lg:text-[15px] leading-[1.75] antialiased"
              style={{
                fontFamily: "var(--font-manrope), ui-sans-serif, system-ui, sans-serif",
                fontWeight: 400,
                color: "#666666",
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
              }}
            >
              To become a trusted global partner for luxury brands seeking innovative, sustainable, and unforgettable packaging solutions.
            </p>
          </div>

          {/* Right Column: Our Mission */}
          <div className="flex flex-col">
            <h3
              className="text-lg sm:text-[19px] lg:text-[20px] text-[#0F2744] tracking-[-0.01em] mb-2 sm:mb-2.5"
              style={{
                fontFamily: "var(--font-manrope), ui-sans-serif, system-ui, sans-serif",
                fontWeight: 600,
                color: "#0F2744",
              }}
            >
              Our Mission
            </h3>
            <p
              className="text-[14px] sm:text-[14.5px] lg:text-[15px] leading-[1.75] antialiased"
              style={{
                fontFamily: "var(--font-manrope), ui-sans-serif, system-ui, sans-serif",
                fontWeight: 400,
                color: "#666666",
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
              }}
            >
              To create packaging that enhances product value, strengthens brand perception, and delivers a memorable unboxing experience for every customer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisionMission;
