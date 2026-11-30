import React from "react";
import {
  MousePointerClick,
  Settings,
  CheckCircle2,
  Package,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

interface StepItem {
  badge: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const STEPS: StepItem[] = [
  {
    badge: "01",
    title: "Choose Your Collection",
    desc: "Explore our packaging collections and select the products you need for your brand.",
    icon: MousePointerClick,
  },
  {
    badge: "02",
    title: "Customize Materials & Branding",
    desc: "Choose materials, colours, finishes, ribbons and branding details to match your identity.",
    icon: Settings,
  },
  {
    badge: "03",
    title: "Approve Sample",
    desc: "Review and approve the packaging sample before proceeding with bulk production.",
    icon: CheckCircle2,
  },
  {
    badge: "04",
    title: "Production & Delivery",
    desc: "Once approved, we proceed with production and arrange delivery of your completed packaging suite.",
    icon: Package,
  },
];

export function CollectionsHowItWorks({ className = "" }: { className?: string }) {
  return (
    <section
      className={`w-full bg-[#F6F0E8] border-y border-[#C7A86A]/25 py-9 sm:py-11 lg:py-13 text-[#0F2744] overflow-hidden ${className}`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ================================================================ */}
        {/* 1. SECTION HEADING (Compact, refined spacing)                    */}
        {/* ================================================================ */}
        <div className="text-center mb-8 sm:mb-9 lg:mb-11">
          <span className="text-[11px] sm:text-xs tracking-[0.32em] text-[#C7A86A] font-semibold uppercase block mb-2">
            FROM CONCEPT TO COMPLETION
          </span>
          <div className="inline-flex items-center justify-center gap-3 sm:gap-4">
            <div className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#A77B32]/60" />
            <h2 className="font-display font-serif text-3xl sm:text-4xl lg:text-[40px] text-[#0F2744] font-normal tracking-tight leading-tight">
              How It Works
            </h2>
            <div className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#A77B32]/60" />
          </div>
        </div>

        {/* ================================================================ */}
        {/* 2. DESKTOP LAYOUT (Four connected steps in one horizontal row)   */}
        {/* ================================================================ */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-start gap-2 xl:gap-4 max-w-6xl mx-auto">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === STEPS.length - 1;

            return (
              <React.Fragment key={step.badge}>
                {/* Step Card */}
                <div className="group flex flex-col items-center text-center px-2 cursor-default">
                  {/* Circular Icon Container with Prominent Gold Badge */}
                  <div className="relative mb-4 xl:mb-5">
                    {/* Deep Navy Circular Container */}
                    <div className="w-20 h-20 xl:w-22 xl:h-22 rounded-full bg-[#0F2744] border border-[#C7A86A]/35 flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#C7A86A] group-hover:shadow-xl">
                      <Icon
                        className="w-8 h-8 xl:w-9 xl:h-9 text-[#C7A86A] transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.6}
                      />
                    </div>

                    {/* Prominent Gold Step Number Badge */}
                    <span className="absolute -top-1.5 -right-1.5 w-7 h-7 xl:w-7.5 xl:h-7.5 rounded-full bg-[#C7A86A] text-[#0F2744] font-serif font-bold text-xs xl:text-[13px] flex items-center justify-center shadow-xs border-2 border-[#F6F0E8] transition-colors duration-300 group-hover:bg-[#d8be86]">
                      {step.badge}
                    </span>
                  </div>

                  {/* Step Label */}
                  <span className="text-[10.5px] xl:text-[11px] tracking-[0.25em] text-[#C7A86A] font-semibold uppercase mb-1 block">
                    STEP {step.badge}
                  </span>

                  {/* Step Title */}
                  <h3 className="font-display font-serif text-[17px] xl:text-lg font-medium text-[#0F2744] leading-snug tracking-tight group-hover:text-[#0F2744] transition-colors">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-1.5 text-xs xl:text-[13px] text-[#0F2744]/75 leading-relaxed font-sans max-w-[225px]">
                    {step.desc}
                  </p>
                </div>

                {/* High-Contrast Gold Connecting Line & Arrow (#A77B32) */}
                {!isLast && (
                  <div className="flex items-center justify-center gap-1 w-12 xl:w-16 mt-[32px] xl:mt-[36px] text-[#A77B32]">
                    <div className="h-[1.5px] w-full bg-[#A77B32]" />
                    <ArrowRight className="w-4 h-4 xl:w-4.5 xl:h-4.5 text-[#A77B32] shrink-0 -ml-1" strokeWidth={2.2} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* 3. TABLET LAYOUT (Two columns and two rows)                      */}
        {/* ================================================================ */}
        <div className="hidden md:block lg:hidden max-w-2xl mx-auto space-y-7">
          {/* Row 1: Step 01 -> Step 02 */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4">
            {/* Step 01 */}
            <div className="group flex flex-col items-center text-center px-4 cursor-default">
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-[#0F2744] border border-[#C7A86A]/35 flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#C7A86A] group-hover:shadow-xl">
                  <MousePointerClick className="w-8 h-8 text-[#C7A86A] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#C7A86A] text-[#0F2744] font-serif font-bold text-xs flex items-center justify-center shadow-xs border-2 border-[#F6F0E8]">
                  01
                </span>
              </div>
              <span className="text-[10.5px] tracking-[0.25em] text-[#C7A86A] font-semibold uppercase mb-1 block">
                STEP 01
              </span>
              <h3 className="font-display font-serif text-lg font-medium text-[#0F2744] leading-snug">
                {STEPS[0].title}
              </h3>
              <p className="mt-1.5 text-xs text-[#0F2744]/75 leading-relaxed font-sans max-w-[240px]">
                {STEPS[0].desc}
              </p>
            </div>

            {/* Connecting Arrow in #A77B32 */}
            <div className="flex items-center justify-center gap-1 w-12 mt-[32px] text-[#A77B32]">
              <div className="h-[1.5px] w-full bg-[#A77B32]" />
              <ArrowRight className="w-4 h-4 text-[#A77B32] shrink-0 -ml-1" strokeWidth={2.2} />
            </div>

            {/* Step 02 */}
            <div className="group flex flex-col items-center text-center px-4 cursor-default">
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-[#0F2744] border border-[#C7A86A]/35 flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#C7A86A] group-hover:shadow-xl">
                  <Settings className="w-8 h-8 text-[#C7A86A] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#C7A86A] text-[#0F2744] font-serif font-bold text-xs flex items-center justify-center shadow-xs border-2 border-[#F6F0E8]">
                  02
                </span>
              </div>
              <span className="text-[10.5px] tracking-[0.25em] text-[#C7A86A] font-semibold uppercase mb-1 block">
                STEP 02
              </span>
              <h3 className="font-display font-serif text-lg font-medium text-[#0F2744] leading-snug">
                {STEPS[1].title}
              </h3>
              <p className="mt-1.5 text-xs text-[#0F2744]/75 leading-relaxed font-sans max-w-[240px]">
                {STEPS[1].desc}
              </p>
            </div>
          </div>

          {/* Midpoint Transition between Row 1 and Row 2 in #A77B32 */}
          <div className="flex items-center justify-center text-[#A77B32]/70">
            <div className="h-[1.5px] w-12 bg-[#A77B32]/60" />
            <ArrowDown className="w-4 h-4 text-[#A77B32] mx-2" strokeWidth={2.2} />
            <div className="h-[1.5px] w-12 bg-[#A77B32]/60" />
          </div>

          {/* Row 2: Step 03 -> Step 04 */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4">
            {/* Step 03 */}
            <div className="group flex flex-col items-center text-center px-4 cursor-default">
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-[#0F2744] border border-[#C7A86A]/35 flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#C7A86A] group-hover:shadow-xl">
                  <CheckCircle2 className="w-8 h-8 text-[#C7A86A] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#C7A86A] text-[#0F2744] font-serif font-bold text-xs flex items-center justify-center shadow-xs border-2 border-[#F6F0E8]">
                  03
                </span>
              </div>
              <span className="text-[10.5px] tracking-[0.25em] text-[#C7A86A] font-semibold uppercase mb-1 block">
                STEP 03
              </span>
              <h3 className="font-display font-serif text-lg font-medium text-[#0F2744] leading-snug">
                {STEPS[2].title}
              </h3>
              <p className="mt-1.5 text-xs text-[#0F2744]/75 leading-relaxed font-sans max-w-[240px]">
                {STEPS[2].desc}
              </p>
            </div>

            {/* Connecting Arrow in #A77B32 */}
            <div className="flex items-center justify-center gap-1 w-12 mt-[32px] text-[#A77B32]">
              <div className="h-[1.5px] w-full bg-[#A77B32]" />
              <ArrowRight className="w-4 h-4 text-[#A77B32] shrink-0 -ml-1" strokeWidth={2.2} />
            </div>

            {/* Step 04 */}
            <div className="group flex flex-col items-center text-center px-4 cursor-default">
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-[#0F2744] border border-[#C7A86A]/35 flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#C7A86A] group-hover:shadow-xl">
                  <Package className="w-8 h-8 text-[#C7A86A] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#C7A86A] text-[#0F2744] font-serif font-bold text-xs flex items-center justify-center shadow-xs border-2 border-[#F6F0E8]">
                  04
                </span>
              </div>
              <span className="text-[10.5px] tracking-[0.25em] text-[#C7A86A] font-semibold uppercase mb-1 block">
                STEP 04
              </span>
              <h3 className="font-display font-serif text-lg font-medium text-[#0F2744] leading-snug">
                {STEPS[3].title}
              </h3>
              <p className="mt-1.5 text-xs text-[#0F2744]/75 leading-relaxed font-sans max-w-[240px]">
                {STEPS[3].desc}
              </p>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 4. MOBILE LAYOUT (Four vertically stacked steps with connectors) */}
        {/* ================================================================ */}
        <div className="md:hidden max-w-sm mx-auto px-2">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isLast = idx === STEPS.length - 1;

            return (
              <div key={s.badge} className="flex flex-col items-center text-center">
                {/* Step Circle & Badge */}
                <div className="relative mb-3.5">
                  <div className="w-18 h-18 rounded-full bg-[#0F2744] border border-[#C7A86A]/35 flex items-center justify-center shadow-md">
                    <Icon className="w-7 h-7 text-[#C7A86A]" strokeWidth={1.6} />
                  </div>
                  <span className="absolute -top-1 -right-1 w-6.5 h-6.5 rounded-full bg-[#C7A86A] text-[#0F2744] font-serif font-bold text-xs flex items-center justify-center shadow-xs border-2 border-[#F6F0E8]">
                    {s.badge}
                  </span>
                </div>

                {/* Step Label */}
                <span className="text-[10px] tracking-[0.25em] text-[#C7A86A] font-semibold uppercase mb-1 block">
                  STEP {s.badge}
                </span>

                {/* Step Title */}
                <h3 className="font-display font-serif text-base font-medium text-[#0F2744] leading-snug">
                  {s.title}
                </h3>

                {/* Step Description */}
                <p className="mt-1.5 text-xs text-[#0F2744]/75 leading-relaxed font-sans max-w-[260px]">
                  {s.desc}
                </p>

                {/* Vertical Connecting Line to Next Step in #A77B32 */}
                {!isLast && (
                  <div className="flex flex-col items-center justify-center my-3.5 text-[#A77B32]">
                    <div className="w-[1.5px] h-7 bg-[#A77B32]" />
                    <ArrowDown className="w-3.5 h-3.5 text-[#A77B32] mt-0.5" strokeWidth={2.2} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CollectionsHowItWorks;
