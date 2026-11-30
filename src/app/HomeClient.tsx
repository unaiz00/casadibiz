"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import CollectionsGrid from "@/components/CollectionsGrid";
import OrderingProcess from "@/components/OrderingProcess";
import CraftOfPackaging from "@/components/CraftOfPackaging";
import CategoriesShowcase from "@/components/CategoriesShowcase";
import HomeCTA from "@/components/HomeCTA";
import EnquiryModal from "@/components/EnquiryModal";


/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="relative w-full overflow-hidden flex items-center h-[560px] xs:h-[580px] sm:h-[600px] md:h-[480px] lg:h-[500px] bg-[#0F2744]">
      {/* 1. Full-width hero background: Original uncompressed herof2.webp on desktop/tablet, herom2.webp on mobile */}
      {/* Desktop & Tablet Image (herof2.webp) */}
      <div className="hidden sm:block absolute inset-0 w-full h-full select-none pointer-events-none z-0">
        <Image
          src="/assets/hero/herof2-panoramic.webp"
          alt="Luxury CASA DI BIZ bespoke packaging"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
      </div>

      {/* Mobile Optimized Hero Image (herom2.webp) */}
      <div className="block sm:hidden absolute inset-0 w-full h-full select-none pointer-events-none z-0">
        <Image
          src="/assets/hero/herom2.webp"
          alt="Luxury CASA DI BIZ bespoke packaging"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>

      {/* 2. Gradient Overlay for Text Readability - Strictly confined to Text Areas (0% overlay on products) */}
      {/* Desktop gradient: strictly on left behind text (~36-40%), completely clear of right-side products */}
      <div
        className="hidden sm:block absolute inset-y-0 left-0 w-full sm:max-w-[44%] md:max-w-[40%] lg:max-w-[36%] bg-gradient-to-r from-[#0F2744]/80 via-[#0F2744]/25 to-transparent pointer-events-none z-1"
        aria-hidden="true"
      />
      {/* Mobile gradient: strictly behind top text only, 0% overlay on bottom products */}
      <div
        className="block sm:hidden absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-[#0F2744]/75 via-[#0F2744]/30 to-transparent pointer-events-none z-1"
        aria-hidden="true"
      />

      {/* 3. Text Content Block (Left aligned on desktop, centered on mobile) */}
      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 z-10 h-full flex flex-col justify-start sm:justify-center pt-7 xs:pt-8 sm:pt-0">
        <div className="w-full sm:max-w-[50%] md:max-w-[46%] lg:max-w-[44%] flex flex-col items-center sm:items-start text-center sm:text-left">
          {/* Main Heading */}
          <h1 className="font-display font-serif text-[28px] xs:text-[32px] sm:text-[36px] md:text-[38px] lg:text-[42px] xl:text-[46px] leading-[1.16] sm:leading-[1.14] tracking-tight text-[#FAF8F5] font-normal mb-0 text-center sm:text-left">
            <span className="block">Luxury Isn&apos;t Just Inside</span>
            <span className="block mt-0.5 sm:mt-1">
              It Starts With the{" "}
              <span className="italic text-[#C7A86A] font-serif">
                Packaging
              </span>
            </span>
          </h1>

          {/* Supporting description */}
          <p className="font-sans text-[13.5px] xs:text-[14px] sm:text-[14.5px] lg:text-[15px] text-[#FAF8F5] font-light leading-relaxed max-w-[320px] xs:max-w-[360px] sm:max-w-[460px] mt-2 sm:mt-2.5 lg:mt-3 text-center sm:text-left">
            Bespoke packaging and customised gifts, thoughtfully crafted to reflect your brand.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row items-center justify-center sm:justify-start gap-2.5 sm:gap-3.5 w-full mt-3.5 sm:mt-4 lg:mt-5">
            <Link
              href="/collections"
              className="inline-flex items-center justify-center h-[38px] sm:h-[44px] px-4 xs:px-5 sm:px-6 rounded-full text-[10.5px] xs:text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] font-semibold uppercase bg-[#C7A86A] text-[#0F2744] hover:bg-[#FAF8F5] hover:text-[#0F2744] border border-[#C7A86A] active:scale-95 transition-all duration-300 ease-out whitespace-nowrap shrink-0 shadow-sm"
            >
              EXPLORE NOW
            </Link>
            <Link
              href="/contact?enquiry=open"
              className="inline-flex items-center justify-center h-[38px] sm:h-[44px] px-4 xs:px-5 sm:px-6 rounded-full text-[10.5px] xs:text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] font-semibold uppercase bg-[#FAF8F5] text-[#0F2744] hover:bg-[#C7A86A] hover:text-[#0F2744] hover:border-[#C7A86A] border border-[#FAF8F5] active:scale-95 transition-all duration-300 ease-out whitespace-nowrap shrink-0 shadow-sm"
            >
              REQUEST A QUOTE
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Featured collection ---------------- */
function Featured() {
  return (
    <section className="w-full bg-[#071526]">
      <div className="relative min-h-[350px] xs:min-h-[365px] sm:min-h-[370px] md:min-h-[360px] lg:min-h-[400px] xl:min-h-[410px] sm:h-[370px] md:h-[360px] lg:h-[400px] xl:h-[410px] overflow-hidden flex items-start sm:items-center">

        {/* Responsive Background Images: Mobile dedicated ftcp.webp, Desktop imsec2.jpeg */}
        <picture className="absolute inset-0 h-full w-full block">
          <source media="(min-width: 640px)" srcSet="/assets/imsec2.jpeg" />
          <source media="(max-width: 639px)" srcSet="/assets/ftcp.webp" />
          <img
            src="/assets/imsec2.jpeg"
            alt="Luxury jewelry packaging with ring box, velvet pouch and shopping bag"
            width={1672}
            height={941}
            loading="lazy"
            className="h-full w-full object-cover object-right sm:object-center"
          />
        </picture>

        {/* Desktop Gradient Overlay preserved / subtle fade on mobile */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071526]/85 via-[#071526]/35 to-transparent sm:from-navy/85 sm:via-navy/60 sm:to-navy/20 pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 xs:px-6 lg:px-8 pt-7 xs:pt-8 sm:pt-0 sm:py-0">
          <div className="w-full max-w-[58%] xs:max-w-[54%] sm:max-w-lg lg:max-w-[580px] xl:max-w-[680px] 2xl:max-w-[740px] text-left flex flex-col items-start">
            <p className="text-[11px] xs:text-[12px] sm:text-xs tracking-[0.2em] xs:tracking-[0.24em] sm:tracking-[0.32em] text-gold font-medium mb-1.5 sm:mb-2 lg:mb-2.5 uppercase text-left">
              FEATURED COLLECTION
            </p>
            <h2 className="font-display text-[24px] xs:text-[26px] sm:text-[42px] md:text-[52px] lg:text-[70px] xl:text-[78px] 2xl:text-[82px] text-[#F6F0E8] leading-[1.06] sm:leading-[0.98] lg:leading-[0.96] tracking-tight font-normal text-left">
              <span className="block">Luxury Jewellery</span>
              <span className="block">Packaging</span>
            </h2>
            <p className="text-[#FAF8F5] italic font-display text-[14px] xs:text-[15px] sm:text-lg md:text-xl lg:text-[22px] xl:text-[24px] mt-2 sm:mt-2.5 lg:mt-3 text-left">
              Minimal. Elegant. Memorable.
            </p>

            <Link
              href="/collections"
              className="mt-3.5 xs:mt-4 sm:mt-5 lg:mt-6 inline-flex items-center gap-1.5 sm:gap-3 rounded-md bg-gradient-to-r from-[#d9bd85] to-[#c8a15a] text-cream px-3.5 xs:px-4 sm:px-7 py-2 xs:py-2.5 sm:py-3.5 text-[9.5px] xs:text-[10.5px] sm:text-xs tracking-[0.2em] sm:tracking-[0.28em] font-medium hover:-translate-y-0.5 active:translate-y-0 transition duration-200"
            >
              VIEW COLLECTION <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />


            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ---------------- FAQ ---------------- */
const HOME_FAQS = [
  {
    q: "How can I get a quotation for my packaging requirements?",
    a: "Simply contact our team through the enquiry form or WhatsApp. Share your preferred packaging type, dimensions, quantity, material preferences and customization requirements. Our team will review your requirements and provide a quotation.",
  },
  {
    q: "Can I request a sample before placing a bulk order?",
    a: "Sample availability depends on the product and customization requirements. Contact our team to discuss sample options, associated costs and timelines before proceeding with bulk production.",
  },
  {
    q: "What do you need from me to create custom packaging?",
    a: "Ideally, provide your brand logo in a high-resolution vector format, preferred colors, packaging dimensions, reference images and any specific design requirements. Our team can use these details to understand your vision.",
  },
  {
    q: "How long does custom packaging production take?",
    a: "Production timelines depend on the product type, order quantity, material availability and customization complexity. An estimated timeline can be provided after reviewing and confirming your requirements.",
  },
];

function HomeFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="relative w-full bg-[#F6F0E8] py-10 sm:py-14 border-t border-[#C7A86A]/20 text-[#0F2744]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#C7A86A] font-semibold mb-2 block">
            FAQ
          </span>
          <h2 className="font-display font-serif text-3xl sm:text-4xl text-[#0F2744] font-normal tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Desktop & Tablet: Two equal-width parallel columns */}
        <div className="max-w-5xl mx-auto hidden md:grid md:grid-cols-2 gap-5 lg:gap-6 items-start">
          {/* Left Column: Even indices */}
          <div className="space-y-4">
            {HOME_FAQS.map((f, i) => {
              if (i % 2 !== 0) return null;
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className="bg-[#FAF8F5] border border-[#C7A86A]/20 rounded-xl p-4 sm:p-5 transition-all duration-300 hover:border-[#C7A86A]/45 shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-start justify-between gap-3 text-left group cursor-pointer"
                  >
                    <span className="flex items-start gap-2.5 font-display font-serif text-base text-[#0F2744] group-hover:text-[#C7A86A] transition-colors leading-snug">
                      <HelpCircle className="h-4.5 w-4.5 text-[#C7A86A] shrink-0 mt-0.5" />
                      <span>{f.q}</span>
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 text-[#C7A86A] shrink-0 mt-0.5 transition-transform duration-300 ${open ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${open
                        ? "max-h-60 mt-3 pt-3 border-t border-[#C7A86A]/15 opacity-100"
                        : "max-h-0 opacity-0"
                      }`}
                  >
                    <p className="text-xs sm:text-[13px] text-[#0F2744]/80 leading-relaxed pl-7 font-sans">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Odd indices */}
          <div className="space-y-4">
            {HOME_FAQS.map((f, i) => {
              if (i % 2 === 0) return null;
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className="bg-[#FAF8F5] border border-[#C7A86A]/20 rounded-xl p-4 sm:p-5 transition-all duration-300 hover:border-[#C7A86A]/45 shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-start justify-between gap-3 text-left group cursor-pointer"
                  >
                    <span className="flex items-start gap-2.5 font-display font-serif text-base text-[#0F2744] group-hover:text-[#C7A86A] transition-colors leading-snug">
                      <HelpCircle className="h-4.5 w-4.5 text-[#C7A86A] shrink-0 mt-0.5" />
                      <span>{f.q}</span>
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 text-[#C7A86A] shrink-0 mt-0.5 transition-transform duration-300 ${open ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${open
                        ? "max-h-60 mt-3 pt-3 border-t border-[#C7A86A]/15 opacity-100"
                        : "max-h-0 opacity-0"
                      }`}
                  >
                    <p className="text-xs sm:text-[13px] text-[#0F2744]/80 leading-relaxed pl-7 font-sans">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: One column, stacked vertically */}
        <div className="md:hidden space-y-3.5 max-w-lg mx-auto">
          {HOME_FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <div
                key={f.q}
                className="bg-[#FAF8F5] border border-[#C7A86A]/20 rounded-xl p-4 transition-all duration-300 hover:border-[#C7A86A]/45 shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="flex w-full items-start justify-between gap-3 text-left group cursor-pointer"
                >
                  <span className="flex items-start gap-2.5 font-display font-serif text-base text-[#0F2744] group-hover:text-[#C7A86A] transition-colors leading-snug">
                    <HelpCircle className="h-4.5 w-4.5 text-[#C7A86A] shrink-0 mt-0.5" />
                    <span>{f.q}</span>
                  </span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 text-[#C7A86A] shrink-0 mt-0.5 transition-transform duration-300 ${open ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${open
                      ? "max-h-60 mt-2.5 pt-2.5 border-t border-[#C7A86A]/15 opacity-100"
                      : "max-h-0 opacity-0"
                    }`}
                >
                  <p className="text-xs text-[#0F2744]/80 leading-relaxed pl-7 font-sans">
                    {f.a}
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

export default function HomeClient() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("enquiry") === "open") {
        setModalOpen(true);
      }
    }
  }, []);

  const handleCloseModal = () => {
    setModalOpen(false);
    if (typeof window !== "undefined" && window.location.search.includes("enquiry=open")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("enquiry");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    }
  };

  return (
    <div className="min-h-screen bg-ivory">
      <SiteHeader />
      <main>
        <Hero />
        <CategoriesShowcase />
        <Featured />
        <OrderingProcess />
        <CraftOfPackaging />
        <CollectionsGrid />
        <HomeFAQ />
        <HomeCTA />
      </main>
      <SiteFooter />
      {modalOpen && <EnquiryModal onClose={handleCloseModal} />}
    </div>
  );
}
