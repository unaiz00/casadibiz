import {
  ClipboardList,
  Palette,
  FileCheck,
  Boxes,
  Truck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Share Your Requirements",
    description: "Share your packaging requirements and brand vision.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Choose Materials",
    description: "Choose size, material, colours and finishing.",
    icon: Palette,
  },
  {
    step: "03",
    title: "Approve Artwork",
    description: "Review and approve the artwork or sample.",
    icon: FileCheck,
  },
  {
    step: "04",
    title: "Bulk Production",
    description: "Once approved, bulk production begins.",
    icon: Boxes,
  },
  {
    step: "05",
    title: "Delivery",
    description: "Your finished packaging is delivered to your location.",
    icon: Truck,
  },
];

export function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="relative w-full bg-[#0F2744] py-9 sm:py-11 lg:py-12 text-[#FAF8F5] overflow-hidden"
    >
      {/* Subtle Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#1B3B60]/35 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header — Compact spacing without "OUR PROCESS" eyebrow */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-8 lg:mb-9">
          <h2 className="font-display font-serif text-2xl sm:text-3xl lg:text-[34px] leading-tight text-[#FAF8F5] font-normal tracking-tight mb-1.5 sm:mb-2">
            How We Work
          </h2>
          <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#FAF8F5]/80 font-light leading-relaxed">
            A simple process to bring your packaging vision to life.
          </p>
        </div>

        {/* Desktop Process: 5 Connected Horizontal Steps */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-3 xl:gap-4 relative items-start">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const isLast = idx === steps.length - 1;
            return (
              <div key={idx} className="relative flex flex-col items-center text-center px-1.5">
                {/* Connecting subtle gold arrow (except for last item) */}
                {!isLast && (
                  <div
                    className="absolute top-5 left-[60%] w-[80%] flex items-center justify-center pointer-events-none z-0"
                    aria-hidden="true"
                  >
                    <div className="h-[1px] w-full bg-gradient-to-r from-[#C7A86A]/45 to-[#C7A86A]/20" />
                    <ArrowRight className="w-3.5 h-3.5 text-[#C7A86A]/60 -ml-1 shrink-0" />
                  </div>
                )}

                {/* Numbered Gold Badge & Icon Container */}
                <div className="relative z-10 w-11 h-11 xl:w-12 xl:h-12 rounded-full bg-[#0F2744] border-2 border-[#C7A86A] flex items-center justify-center text-[#C7A86A] mb-3 xl:mb-3.5 shadow-sm">
                  <Icon className="w-5 h-5 text-[#C7A86A] stroke-[1.75]" />
                  <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.2 rounded-full bg-[#C7A86A] text-[#0F2744] font-sans text-[9.5px] font-bold tracking-tight">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-serif text-[14.5px] xl:text-[15.5px] text-[#FAF8F5] font-medium mb-1 leading-snug">
                  {item.title}
                </h3>
                <p className="font-sans text-[12px] xl:text-[12.5px] text-[#FAF8F5]/75 leading-relaxed font-light max-w-[210px] mx-auto">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tablet: 2-3 Column Grid / Mobile: Vertical Compact Flow */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#FAF8F5]/5 border border-[#C7A86A]/15"
              >
                <div className="relative shrink-0 w-10 h-10 rounded-full bg-[#0F2744] border border-[#C7A86A] flex items-center justify-center text-[#C7A86A]">
                  <Icon className="w-4.5 h-4.5 text-[#C7A86A] stroke-[1.75]" />
                  <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.2 rounded-full bg-[#C7A86A] text-[#0F2744] font-sans text-[9px] font-bold">
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-[14.5px] text-[#FAF8F5] font-medium mb-0.5">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[12px] text-[#FAF8F5]/75 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
