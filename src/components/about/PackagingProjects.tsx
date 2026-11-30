import Image from "next/image";
import { Clock, CheckCircle2 } from "lucide-react";

const projects = [
  {
    title: "Luxury Jewellery Box",
    src: "/assets/boxim.jpeg",
    alt: "Custom rigid luxury jewellery box with bespoke gold foil branding",
  },
  {
    title: "Custom Shopping Bag",
    src: "/assets/bags/white1.jpeg",
    alt: "Boutique textured paper shopping bag with embossed logo and grosgrain ribbon handle",
  },
  {
    title: "Jewellery Presentation Box",
    src: "/assets/storage/Classic_Wooden_Jewellery_Case.jpeg",
    alt: "Handcrafted wooden and leatherette jewellery presentation display case",
  },
  {
    title: "Ribbon-Wrapped Gift Box",
    src: "/assets/cotton_nylon_ribbon.jpeg",
    alt: "Bespoke gift box with customized double-faced woven-edge ribbon",
  },
];

export function PackagingProjects() {
  return (
    <section className="relative w-full bg-[#F6F0E8] py-14 sm:py-16 lg:py-20 text-[#0F2744] border-t border-[#C7A86A]/20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* Left Column: Real Packaging Projects (approx. 58% / 7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="mb-6 sm:mb-8 text-center sm:text-left">
              <span className="text-[#C7A86A] text-xs uppercase tracking-[0.3em] font-semibold mb-2 block">
                PORTFOLIO PREVIEW
              </span>
              <h2 className="font-display font-serif text-3xl sm:text-4xl lg:text-[40px] text-[#0F2744] font-normal tracking-tight mb-2">
                Real Packaging Projects
              </h2>
              <p className="font-sans text-[14px] sm:text-[15px] text-[#0F2744]/75 font-light leading-relaxed">
                A glimpse of our work.
              </p>
            </div>

            {/* 2x2 Image Grid */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5">
              {projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#C7A86A]/20 shadow-sm"
                >
                  <Image
                    src={proj.src}
                    alt={proj.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 45vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Subtle bottom caption gradient overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 bg-gradient-to-t from-[#0F2744]/80 via-[#0F2744]/40 to-transparent">
                    <p className="text-white text-[11px] sm:text-xs font-serif tracking-wide truncate">
                      {proj.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Minimum Order & Production Timeline (approx. 42% / 5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF8F5] rounded-2xl p-7 sm:p-9 lg:p-10 shadow-sm border border-[#C7A86A]/25">
              <span className="text-[#C7A86A] text-[11px] uppercase tracking-[0.25em] font-semibold block mb-2">
                PRODUCTION STANDARDS
              </span>
              <h3 className="font-display font-serif text-2xl sm:text-[26px] lg:text-[28px] text-[#0F2744] font-normal tracking-tight mb-3">
                Minimum Order &amp; Production Timeline
              </h3>
              <p className="font-sans text-[14px] sm:text-[14.5px] text-[#0F2744]/75 leading-relaxed font-light mb-6 sm:mb-7">
                Minimum order quantity starts above 1,000 pieces.
              </p>

              {/* Expanded Single Production Card: Samples */}
              <div className="p-5 sm:p-6 rounded-xl bg-[#F6F0E8]/70 border border-[#C7A86A]/20">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0F2744] flex items-center justify-center text-[#C7A86A] shrink-0 shadow-sm border border-[#C7A86A]/25">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#C7A86A]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 mb-1.5">
                      <h4 className="font-serif text-[16px] sm:text-[17px] font-semibold text-[#0F2744]">
                        Samples
                      </h4>
                      <span className="font-sans text-[13px] sm:text-[13.5px] text-[#C7A86A] font-semibold tracking-wide">
                        7–14 Working Days
                      </span>
                    </div>
                    <p className="font-sans text-[12.5px] sm:text-[13px] text-[#0F2744]/70 leading-relaxed font-light">
                      Physical pre-production proofs to evaluate materials, color accuracy, and structure.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quality Guarantee Note */}
              <div className="mt-6 pt-5 border-t border-[#C7A86A]/20 flex items-center gap-2.5 text-xs sm:text-[13px] text-[#0F2744]/75">
                <CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#C7A86A] shrink-0" />
                <span>Quality assured through every stage of manufacturing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
