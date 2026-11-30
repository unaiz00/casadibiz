import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, ArrowRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function AboutCTA() {
  return (
    <div className="relative w-full">
      {/* ---------------- 8. FINAL CTA — BURJ ARTWORK BANNER ---------------- */}
      <section className="relative w-full overflow-hidden flex items-center justify-center h-[220px] sm:h-[240px] lg:h-[260px] bg-[#0F2744]">
        {/* Background Artwork - burj.webp */}
        <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
          <Image
            src="/assets/burj.webp"
            alt="Dubai skyline luxury bespoke packaging manufacturer"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_32%] sm:object-[center_32%]"
          />
        </div>

        {/* Subtle center navy vignette on mobile for optimal text contrast */}
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-[#0F2744]/25 to-transparent pointer-events-none z-1 sm:hidden" />

        {/* Centered CTA Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center flex flex-col items-center justify-center">
          <h2 className="font-display font-serif text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] text-[#C7A86A] italic font-normal tracking-tight mb-4 sm:mb-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] leading-tight text-center">
            Let&apos;s Create Something Beautiful Together
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {/* Button 1: REQUEST A QUOTE */}
            <Link
              href="/contact?enquiry=open"
              className="inline-flex items-center justify-center gap-2 h-[40px] sm:h-[44px] px-6 sm:px-7 rounded-full text-xs tracking-[0.14em] font-semibold uppercase bg-[#C7A86A] text-[#0F2744] hover:bg-[#FAF8F5] border border-[#C7A86A] active:scale-95 transition-all duration-300 ease-out shadow-sm whitespace-nowrap"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Subtle vertical divider between buttons on desktop */}
            <div className="hidden sm:block w-px h-6 bg-[#C7A86A]/40 mx-0.5" aria-hidden="true" />

            {/* Button 2: Chat on WhatsApp */}
            <a
              href="https://wa.me/971563374248"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-[40px] sm:h-[44px] px-5 sm:px-6 rounded-full text-xs tracking-[0.14em] font-semibold uppercase bg-transparent text-[#FAF8F5] border border-[#C7A86A] hover:bg-[#C7A86A]/15 active:scale-95 transition-all duration-300 ease-out whitespace-nowrap"
            >
              <SiWhatsapp className="w-4 h-4 text-[#C7A86A]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- 9. CONTACT INFORMATION STRIP ---------------- */}
      <section className="relative w-full bg-[#F6F0E8] py-5 sm:py-6 border-t border-[#C7A86A]/20 text-[#0F2744]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
            {/* Left Side: Contact Details (Phone, Email, Location) */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-2.5 gap-x-6 sm:gap-x-8 text-xs sm:text-[13px] text-[#0F2744]/90">
              {/* Phone */}
              <a
                href="tel:+971563374248"
                className="inline-flex items-center gap-2 hover:text-[#C7A86A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F2744]" />
                <span className="font-sans font-medium tracking-wide">+971 56 337 4248</span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@casadibiz.com"
                className="inline-flex items-center gap-2 hover:text-[#C7A86A] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0F2744]" />
                <span className="font-sans font-medium tracking-wide">info@casadibiz.com</span>
              </a>

              {/* Location */}
              <div className="inline-flex items-center gap-2 text-[#0F2744]/85">
                <MapPin className="w-3.5 h-3.5 text-[#0F2744]" />
                <span className="font-sans font-medium tracking-wide">Al Quoz Industrial 3, Dubai</span>
              </div>
            </div>

            {/* Right Side: Social Media Icons in Circular Outlines */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/casadibiz?cplk=cnE5NjQ3ZHRzMHNl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#0F2744]/35 hover:border-[#C7A86A] hover:bg-[#FAF8F5] flex items-center justify-center text-[#0F2744] hover:text-[#C7A86A] transition-all duration-200"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/971563374248"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#0F2744]/35 hover:border-[#C7A86A] hover:bg-[#FAF8F5] flex items-center justify-center text-[#0F2744] hover:text-[#C7A86A] transition-all duration-200"
              >
                <SiWhatsapp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
