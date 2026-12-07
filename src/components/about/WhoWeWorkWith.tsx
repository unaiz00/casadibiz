"use client";

interface CategoryItem {
  line1: string;
  line2: string;
  icon: (props: { className?: string }) => React.JSX.Element;
}

// 1. Jewellery Brands: Diamond ring with prong gem
function DiamondRingIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="14" r="6.5" />
      <path d="M8.5 6L12 2.5L15.5 6" />
      <path d="M10 6L12 2.5L14 6" />
      <line x1="8" y1="6" x2="16" y2="6" />
    </svg>
  );
}

// 2. Perfume Brands: Oval flacon bottle with pump spray cap
function PerfumeBottleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="9" y="2" width="6" height="3" rx="0.75" />
      <rect x="10.5" y="5" width="3" height="2" />
      <path d="M6 10.5C6 9 7.5 7.5 12 7.5C16.5 7.5 18 9 18 10.5V17.5C18 19.5 16 21 12 21C8 21 6 19.5 6 17.5V10.5Z" />
      <rect x="8.5" y="11" width="7" height="6" rx="1.5" />
    </svg>
  );
}

// 3. Fashion Boutiques: Tailor's mannequin dress form on stand
function MannequinIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="2.5" r="1.2" />
      <path d="M9.5 4C10 5 11 5.5 12 5.5C13 5.5 14 5 14.5 4L16 6.5C16 8.5 15 9.5 14.5 10.5C14 11.5 14.5 13 15.5 15H8.5C9.5 13 10 11.5 9.5 10.5C9 9.5 8 8.5 8 6.5L9.5 4Z" />
      <line x1="12" y1="15" x2="12" y2="21" />
      <line x1="9" y1="21" x2="15" y2="21" />
      <line x1="12" y1="18.5" x2="10" y2="21" />
      <line x1="12" y1="18.5" x2="14" y2="21" />
    </svg>
  );
}

// 4. Chocolate & Gifting Brands: Tilted segmented chocolate bar
function ChocolateIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <g transform="rotate(-35 12 12)">
        <rect x="7" y="3" width="10" height="18" rx="1.5" />
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="7" y1="7.5" x2="17" y2="7.5" />
        <line x1="7" y1="12" x2="17" y2="12" />
        <line x1="7" y1="16.5" x2="17" y2="16.5" />
      </g>
    </svg>
  );
}

// 5. Corporate Gifting Companies: Gift box with cross ribbon & bow
function GiftBoxIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="4.5" y="9.5" width="15" height="11.5" rx="1.5" />
      <rect x="3" y="7" width="18" height="3" rx="0.8" />
      <line x1="12" y1="7" x2="12" y2="21" />
      <path d="M12 7C10.5 7 8.5 5 9.5 3.5C10.5 2 12 4 12 7Z" />
      <path d="M12 7C13.5 7 15.5 5 14.5 3.5C13.5 2 12 4 12 7Z" />
    </svg>
  );
}

// 6. Event Planners: Calendar with hanging rings and centered star
function EventCalendarIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <line x1="16" y1="2.5" x2="16" y2="5.5" />
      <line x1="8" y1="2.5" x2="8" y2="5.5" />
      <line x1="4" y1="9" x2="20" y2="9" />
      <polygon
        points="12 11 12.8 12.7 14.7 13 13.3 14.3 13.6 16.2 12 15.3 10.4 16.2 10.7 14.3 9.3 13 11.2 12.7"
        fill="#0F2744"
        stroke="none"
      />
    </svg>
  );
}

// 7. Luxury Retail Businesses: Boutique shopping bag with curved handles
function RetailBagIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 7.5L5 20.5H19L18 7.5H6Z" rx="1" />
      <path d="M9 10V5.5C9 3.8 10.3 2.5 12 2.5C13.7 2.5 15 3.8 15 5.5V10" />
    </svg>
  );
}

// 8. E-commerce Brands: Shopping cart with angled wireframe and wheels
function ShoppingCartIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="8" cy="20" r="1.5" fill="#0F2744" />
      <circle cx="18" cy="20" r="1.5" fill="#0F2744" />
      <path d="M2.5 3.5H5.5L7.5 16H19.5L21.5 6.5H6.5" />
    </svg>
  );
}

const categories: CategoryItem[] = [
  { line1: "Jewellery", line2: "Brands", icon: DiamondRingIcon },
  { line1: "Perfume", line2: "Brands", icon: PerfumeBottleIcon },
  { line1: "Fashion", line2: "Boutiques", icon: MannequinIcon },
  { line1: "Chocolate &", line2: "Gifting Brands", icon: ChocolateIcon },
  { line1: "Corporate", line2: "Gifting Companies", icon: GiftBoxIcon },
  { line1: "Event", line2: "Planners", icon: EventCalendarIcon },
  { line1: "Luxury Retail", line2: "Businesses", icon: RetailBagIcon },
  { line1: "E-commerce", line2: "Brands", icon: ShoppingCartIcon },
];

export function WhoWeWorkWith() {
  return (
    <section
      id="who-we-work-with"
      className="relative w-full bg-[#FAF8F5] py-10 sm:py-12 lg:py-14 text-[#0F2744] border-t border-[#C7A86A]/15 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Heading Flanked by Thin Gold Horizontal Lines */}
        <div className="flex items-center justify-center gap-3.5 sm:gap-6 mb-7 sm:mb-9">
          <div className="h-[1px] w-8 sm:w-20 md:w-32 lg:w-44 bg-[#C7A86A]/45 shrink-0" />
          <h2 className="font-display font-serif text-xl xs:text-2xl sm:text-[28px] md:text-3xl text-[#0F2744] font-normal tracking-tight text-center whitespace-nowrap">
            Who We Work With
          </h2>
          <div className="h-[1px] w-8 sm:w-20 md:w-32 lg:w-44 bg-[#C7A86A]/45 shrink-0" />
        </div>

        {/* Desktop Single-Row Showcase: Exactly 8 Cards Side-by-Side */}
        <div className="hidden lg:grid lg:grid-cols-8 gap-2.5 xl:gap-3.5">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="group flex flex-col items-center justify-center h-[105px] xl:h-[114px] px-2 py-3 rounded-2xl bg-[#F8EDE1] hover:bg-[#F5E5D5] transition-all duration-300 text-center shadow-xs select-none"
              >
                {/* Icon sits directly on card without circular badge */}
                <div className="text-[#0F2744] mb-2 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="w-6 h-6 xl:w-[26px] xl:h-[26px]" />
                </div>
                <div className="font-sans text-[11px] xl:text-[12px] font-medium text-[#0F2744] leading-[1.22] text-center tracking-tight">
                  <span className="block">{cat.line1}</span>
                  <span className="block">{cat.line2}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Mobile: Horizontal Swipeable One-Line Flow with Snap Alignment */}
        <div className="lg:hidden -mx-4 px-4 sm:-mx-6 sm:px-6 overflow-x-auto flex gap-2.5 sm:gap-3 scrollbar-none snap-x snap-mandatory py-1">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="snap-start shrink-0 w-[112px] sm:w-[125px] flex flex-col items-center justify-center h-[105px] sm:h-[110px] px-2 py-3 rounded-2xl bg-[#F8EDE1] text-center shadow-xs select-none"
              >
                <div className="text-[#0F2744] mb-2">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="font-sans text-[11px] sm:text-[11.5px] font-medium text-[#0F2744] leading-[1.22] text-center tracking-tight">
                  <span className="block">{cat.line1}</span>
                  <span className="block">{cat.line2}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle swipe indicator on mobile */}
        <div className="lg:hidden flex items-center justify-center gap-1.5 mt-3.5">
          <span className="text-[10.5px] text-[#C7A86A] uppercase tracking-wider font-sans">
            Swipe to view all categories →
          </span>
        </div>
      </div>
    </section>
  );
}
