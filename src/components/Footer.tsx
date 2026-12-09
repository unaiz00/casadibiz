import Link from "next/link";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function SiteFooter() {
  return (
    <footer className="relative w-full bg-[#0F2744] text-[#FAF8F5] overflow-hidden border-t border-[#C7A86A]/20">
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
