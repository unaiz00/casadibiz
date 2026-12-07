import Link from "next/link";
import {
  Gem,
  Palette,
  Package,
  PackageCheck,
  MapPin,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    title: "Custom Packaging Design Support",
    icon: Gem,
  },
  {
    title: "Material & Finishing Guidance",
    icon: Palette,
  },
  {
    title: "Bulk Production and Sourcing",
    icon: Package,
  },
  {
    title: "Samples Available Before Bulk Order",
    icon: PackageCheck,
  },
  {
    title: "Dubai-Based Communication",
    icon: MapPin,
  },
  {
    title: "UAE & GCC Delivery Support",
    icon: ShieldCheck,
  },
];

export function OurStory() {
  return (
    <section className="relative w-full bg-[#FAF8F5] py-9 sm:py-10 lg:py-12 text-[#0F2744]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column – Our Story (approx. 42% / 5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start justify-center">
            <h2 className="font-display font-serif text-3xl sm:text-[34px] lg:text-[38px] leading-[1.16] tracking-tight text-[#0F2744] mb-3 sm:mb-3.5 font-normal">
              Our Story
            </h2>

            <p className="font-sans text-[14px] sm:text-[14.5px] lg:text-[15px] text-[#0F2744]/85 leading-[1.58] font-normal mb-3">
              CASA DI BIZ is a Dubai-based custom packaging studio creating bespoke boxes, bags, pouches, ribbons, wraps and gifting essentials for brands that want their presentation to feel as refined as their product.
            </p>

            <p className="font-sans text-[14px] sm:text-[14.5px] lg:text-[15px] text-[#0F2744]/85 leading-[1.58] font-normal mb-5 sm:mb-6">
              We work with boutiques, jewellery brands, corporate gifting companies and luxury businesses to deliver packaging solutions that leave a lasting impression.
            </p>

            <Link
              href="#who-we-work-with"
              className="inline-flex items-center gap-2 h-[38px] sm:h-[40px] px-5 sm:px-6 rounded-full text-xs font-semibold tracking-[0.12em] uppercase bg-[#C7A86A] text-[#0F2744] hover:bg-[#0F2744] hover:text-[#FAF8F5] transition-all duration-300 shadow-xs active:scale-95 whitespace-nowrap"
            >
              <span>Get to Know Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Right Column – Why Choose Casa Di Biz? (approx. 58% / 7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8EDE1] rounded-2xl p-5 sm:p-6 shadow-xs border border-[#C7A86A]/20">
              {/* Heading */}
              <h3 className="font-display font-serif text-xl sm:text-[22px] lg:text-[24px] text-[#0F2744] font-normal tracking-tight mb-3.5 sm:mb-4">
                Why Choose Casa Di Biz?
              </h3>

              {/* Compact 3-Column x 2-Row Grid (2-Column on Mobile) */}
              <div className="grid grid-cols-2 sm:grid-cols-3">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col items-center text-center px-2 py-3 sm:py-3.5
                        ${/* Vertical dividers */ ""}
                        ${idx % 2 === 0 ? "border-r border-[#C7A86A]/20 sm:border-r-0" : ""}
                        ${idx % 3 !== 2 ? "sm:border-r sm:border-[#C7A86A]/20" : ""}
                        ${/* Horizontal dividers */ ""}
                        ${idx < 4 ? "border-b border-[#C7A86A]/15 sm:border-b-0" : ""}
                        ${idx < 3 ? "sm:border-b sm:border-[#C7A86A]/15" : ""}
                      `}
                    >
                      <div className="text-[#C7A86A] mb-1.5 sm:mb-2 flex items-center justify-center">
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.35} />
                      </div>
                      <h4 className="font-sans text-[11.5px] sm:text-[12px] lg:text-[12.5px] font-medium text-[#0F2744] leading-snug max-w-[125px] sm:max-w-[135px] mx-auto text-center">
                        {feature.title}
                      </h4>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
