import Link from "next/link";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function SiteFooter() {
  return (
    <footer className="relative w-full bg-[#0F2744] text-[#FAF8F5] overflow-hidden border-t border-[#C7A86A]/20">
      {/* ---------------- Decorative Gold Curves & Luxury Ribbon (SVG Behind Content) ---------------- */}

      {/* Bottom-Left Decorative Curves */}
      <div
        className="absolute bottom-0 left-0 w-72 sm:w-96 md:w-[480px] lg:w-[540px] h-48 sm:h-64 pointer-events-none overflow-hidden z-0 select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Curve 1: Entering from left edge and swooping diagonally down towards bottom border */}
          <path
            d="M -5 135 C 50 148, 120 190, 190 285"
            stroke="#C7A86A"
            strokeWidth="2.4"
            strokeOpacity="0.9"
            strokeLinecap="round"
          />
          {/* Curve 2: Secondary curve swooping down-right across to bottom border */}
          <path
            d="M -5 175 C 80 190, 165 225, 240 285"
            stroke="#C7A86A"
            strokeWidth="2.0"
            strokeOpacity="0.82"
            strokeLinecap="round"
          />
          {/* Curve 3: Upper gentle accent curve entering from left edge */}
          <path
            d="M -5 105 C 70 125, 155 195, 290 285"
            stroke="#C7A86A"
            strokeWidth="1.6"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Top-Right Folded 3D Gold Ribbon & Accent Curve */}
      <div
        className="absolute top-0 right-0 w-72 sm:w-96 md:w-[480px] lg:w-[540px] h-36 sm:h-48 lg:h-52 pointer-events-none overflow-hidden z-0 select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 220"
          preserveAspectRatio="xMaxYMin meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="footerGoldRibbonLight" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#FFF0D0" />
              <stop offset="25%" stopColor="#E5CD99" />
              <stop offset="60%" stopColor="#C7A86A" />
              <stop offset="100%" stopColor="#9C7934" />
            </linearGradient>
            <linearGradient id="footerGoldRibbonDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#553A10" />
              <stop offset="45%" stopColor="#7B5B20" />
              <stop offset="100%" stopColor="#3B2708" />
            </linearGradient>
            <linearGradient id="footerGoldRibbonMid" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FAF0D8" />
              <stop offset="50%" stopColor="#C7A86A" />
              <stop offset="100%" stopColor="#7A5618" />
            </linearGradient>
          </defs>

          {/* Thin gold line at top right curving down */}
          <path
            d="M 605 20 C 560 65, 480 135, 380 195"
            stroke="#C7A86A"
            strokeWidth="2.2"
            strokeOpacity="0.88"
            strokeLinecap="round"
          />

          {/* 3D Gold Ribbon swooping down from right edge */}
          <path
            d="M 605 70 C 570 95, 530 120, 480 140 L 475 152 C 525 135, 570 108, 605 85 Z"
            fill="url(#footerGoldRibbonDark)"
          />
          <path
            d="M 605 85 C 565 112, 515 140, 440 168 L 430 156 C 505 130, 555 102, 605 70 Z"
            fill="url(#footerGoldRibbonLight)"
          />
          <path
            d="M 605 70 C 555 102, 505 130, 430 156"
            stroke="url(#footerGoldRibbonMid)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Bottom-Right Decorative Curves (Matching Bottom-Left Language) */}
      <div
        className="absolute bottom-0 right-0 w-72 sm:w-96 md:w-[480px] lg:w-[540px] h-48 sm:h-64 pointer-events-none overflow-hidden z-0 select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 280"
          preserveAspectRatio="xMaxYMax meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Curve 1: Entering from right edge and swooping diagonally down towards bottom border */}
          <path
            d="M 605 128 C 535 148, 465 196, 405 285"
            stroke="#C7A86A"
            strokeWidth="2.4"
            strokeOpacity="0.9"
            strokeLinecap="round"
          />
          {/* Curve 2: Secondary curve swooping down-left across to bottom border */}
          <path
            d="M 605 168 C 515 182, 430 220, 355 285"
            stroke="#C7A86A"
            strokeWidth="2.0"
            strokeOpacity="0.82"
            strokeLinecap="round"
          />
          {/* Curve 3: Upper gentle accent curve entering from right edge */}
          <path
            d="M 605 96 C 525 122, 425 190, 315 285"
            stroke="#C7A86A"
            strokeWidth="1.6"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ---------------- Main Footer Content ---------------- */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-14 pb-12 sm:pt-16 sm:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-0 lg:divide-x lg:divide-[#C7A86A]/20 divide-y divide-[#C7A86A]/15 md:divide-y-0">
          {/* Column 1 – Brand */}
          <div className="lg:pr-8 xl:pr-10 pb-8 md:pb-0 flex flex-col justify-start space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 w-fit group">
              <img
                src="/assets/logo.png"
                alt="CASA DI BIZ — Luxury Packaging"
                className="h-11 sm:h-12 w-auto object-contain brightness-105"
              />
              <span className="font-display font-serif text-xl sm:text-2xl tracking-wider text-[#FAF8F5] group-hover:text-[#C7A86A] transition-colors duration-200">
                CASA DI BIZ
              </span>
            </Link>

            <p className="font-serif italic text-[#FAF8F5] text-sm sm:text-[14.5px] leading-relaxed max-w-xs pt-1">
              &ldquo;Luxury isn&apos;t just inside. It starts with the packaging.&rdquo;
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/casadibiz?cplk=cnE5NjQ3ZHRzMHNl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-[#C7A86A]/35 flex items-center justify-center text-[#C7A86A] hover:bg-[#C7A86A] hover:text-[#0F2744] hover:border-[#C7A86A] transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/971563374248"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full border border-[#C7A86A]/35 flex items-center justify-center text-[#C7A86A] hover:bg-[#C7A86A] hover:text-[#0F2744] hover:border-[#C7A86A] transition-all duration-200"
              >
                <SiWhatsapp className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 – Contact */}
          <div className="pt-8 md:pt-0 lg:px-8 xl:px-10 pb-8 md:pb-0">
            <h4 className="text-[#C7A86A] font-sans text-xs tracking-[0.25em] font-semibold uppercase mb-4 sm:mb-5">
              CONTACT
            </h4>
            <ul className="space-y-3.5 text-[13.5px] sm:text-sm text-[#FAF8F5]/85 font-sans">
              <li>
                <a
                  href="tel:+971563374248"
                  className="inline-flex items-center gap-2.5 hover:text-[#C7A86A] transition-colors duration-200 group"
                >
                  <Phone className="w-4 h-4 text-[#C7A86A] shrink-0" strokeWidth={1.75} />
                  <span>+971 56 337 4248</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@casadibiz.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#C7A86A] transition-colors duration-200 group"
                >
                  <Mail className="w-4 h-4 text-[#C7A86A] shrink-0" strokeWidth={1.75} />
                  <span>info@casadibiz.com</span>
                </a>
              </li>
              <li>
                <div className="inline-flex items-center gap-2.5 text-[#FAF8F5]/85">
                  <MapPin className="w-4 h-4 text-[#C7A86A] shrink-0" strokeWidth={1.75} />
                  <span>Dubai, UAE</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3 – Products */}
          <div className="pt-8 md:pt-0 lg:px-8 xl:px-10 pb-8 md:pb-0">
            <h4 className="text-[#C7A86A] font-sans text-xs tracking-[0.25em] font-semibold uppercase mb-4 sm:mb-5">
              PRODUCTS
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-[13.5px] sm:text-sm text-[#FAF8F5]/85 font-sans">
              <li>
                <Link href="/boxes" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Boxes
                </Link>
              </li>
              <li>
                <Link href="/bags" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Bags
                </Link>
              </li>
              <li>
                <Link href="/pouches" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Pouches
                </Link>
              </li>
              <li>
                <Link href="/wraps" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Wraps
                </Link>
              </li>
              <li>
                <Link href="/ribbons" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Ribbons
                </Link>
              </li>
              <li>
                <Link href="/collections/jewellery-storage-travel-cases/" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Storage Cases
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/gifting" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                  Gifting Essentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 – Company & Help */}
          <div className="pt-8 md:pt-0 lg:pl-8 xl:pl-10 space-y-6">
            {/* Subgroup: Company */}
            <div>
              <h4 className="text-[#C7A86A] font-sans text-xs tracking-[0.25em] font-semibold uppercase mb-3 sm:mb-3.5">
                COMPANY
              </h4>
              <ul className="space-y-2.5 text-[13.5px] sm:text-sm text-[#FAF8F5]/85 font-sans">
                <li>
                  <Link href="/about" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about#how-we-work" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                    Our Process
                  </Link>
                </li>
              </ul>
            </div>

            {/* Subgroup: Help */}
            <div>
              <h4 className="text-[#C7A86A] font-sans text-xs tracking-[0.25em] font-semibold uppercase mb-3 sm:mb-3.5">
                HELP
              </h4>
              <ul className="space-y-2.5 text-[13.5px] sm:text-sm text-[#FAF8F5]/85 font-sans">
                <li>
                  <Link href="/contact" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#C7A86A] transition-colors duration-200 inline-block">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Copyright Section ---------------- */}
      <div className="relative z-10 border-t border-[#C7A86A]/20 py-5 sm:py-6 text-center">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-wider text-[#FAF8F5]/70 font-sans">
            &copy; 2026 CASA DI BIZ. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter as Footer };
export default SiteFooter;
