'use client';

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Gem,
  Settings,
  CheckCircle,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { EnquiryModal, RequestQuotePanel } from "@/components/EnquiryModal";

/* ---------------- Company details ---------------- */
const COMPANY = {
  phone: "+971 56 337 4248",
  phoneRaw: "+971563374248",
  whatsapp: "+971563374248",
  email: "info@casadibiz.com",
  address: "Al Quoz Industrial Area 3, Dubai, United Arab Emirates",
  mapQuery: "Al Quoz Industrial Area 3, Dubai, UAE",
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};

const FAQS = [
  {
    q: "How can I request a quotation?",
    a: "Use the enquiry form on this page. Share your product, quantity, dimensions and finishing preferences, or connect directly on WhatsApp—we reply with a detailed costing within one business day.",
  },
  {
    q: "What is the minimum order quantity (MOQ)?",
    a: "MOQs depend on the product type and construction. Rigid and magnetic boxes typically start at 300 units, bags and pouches at 500, and ribbons at 100 metres. Smaller trial runs can also be arranged.",
  },
  {
    q: "Can I customize my packaging?",
    a: "Yes—size, board type, exterior covering, pantone colour, foil stamping, embossing, debossing, spot UV, custom inserts, and closures are all tailored entirely to your specification.",
  },
  {
    q: "How long does production take?",
    a: "Standard production is 12–18 working days following artwork and pre-production sample approval. Rush timelines are available upon request for urgent launches and repeat orders.",
  },
  {
    q: "Do you provide samples?",
    a: "We provide structural white samples free of charge, as well as fully branded pre-production samples at a nominal fee that is credited back against your bulk order.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. We deliver across the UAE and ship extensively across the GCC (Saudi Arabia, Qatar, Kuwait, Bahrain, Oman) as well as the UK, Europe, and US via door-to-door express air and sea freight.",
  },
];

/* ---------------- Contact Hero Images ---------------- */
export const DESKTOP_CONTACT_HERO_IMAGE = "/assets/hero/herof2-panoramic.webp";
export const MOBILE_CONTACT_HERO_IMAGE = "/assets/contactmp.webp";

export default function ContactPage() {
  const searchParams = useSearchParams();
  const [formOpen, setFormOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const enquiryParam = searchParams.get("enquiry");
    const windowEnquiry =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("enquiry")
        : null;

    if (enquiryParam === "open" || windowEnquiry === "open") {
      setFormOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    document.body.style.overflow = formOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [formOpen]);

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&z=14&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapQuery)}`;

  const handleCloseModal = () => {
    setFormOpen(false);
    if (typeof window !== "undefined" && window.location.search.includes("enquiry=open")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("enquiry");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    }
  };

  const productProp =
    searchParams.get("product") || searchParams.get("model") || searchParams.get("category")
      ? {
        productName: searchParams.get("product") || searchParams.get("model") || undefined,
        category: searchParams.get("category") || undefined,
        material: searchParams.get("material") || undefined,
        variantOrSize: searchParams.get("size") || searchParams.get("width") || undefined,
        color: searchParams.get("color") || undefined,
      }
      : undefined;

  return (
    <div className="min-h-screen bg-[#F6F0E8] text-[#0F2744]">
      {/* Global CSS adjustments */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />

      {/* Global Header */}
      <SiteHeader />

      <main className="w-full overflow-hidden">
        {/* ================================================================ */}
        {/* 1. CONTACT HERO SECTION                                         */}
        {/* ================================================================ */}
        {/* Desktop & Tablet Hero (sm and up) */}
        <section className="hidden sm:block relative w-full bg-[#07162C] overflow-hidden text-[#FAF8F5]">
          {/* Desktop & Tablet Panoramic Image (herof2-panoramic.webp) */}
          <div className="absolute inset-0 w-full h-full select-none pointer-events-none z-0">
            <Image
              src="/assets/hero/herof2-panoramic.webp"
              alt="Bespoke luxury packaging product collection by Casa Di Biz"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right lg:object-center"
            />
          </div>

          {/* Dark Gradient Overlay for Maximum Text Legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#07162C]/92 via-[#07162C]/45 to-transparent w-full sm:max-w-[58%] md:max-w-[52%] lg:max-w-[48%] pointer-events-none z-1"
            aria-hidden="true"
          />

          {/* Hero Content Container — Desktop Height ~360–390px */}
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 h-[360px] md:h-[370px] lg:h-[380px] xl:h-[390px] flex flex-col justify-center">
            {/* Left-Aligned Text Content (Max Width ~48%) */}
            <div className="w-full sm:max-w-[52%] md:max-w-[48%] lg:max-w-[46%] text-left">
              {/* Main Headline */}
              <h1 className="font-display font-serif sm:text-[32px] md:text-[34px] lg:text-[38px] xl:text-[40px] leading-[1.15] tracking-tight text-[#FAF8F5] font-normal mb-2.5 sm:mb-3">
                Let&apos;s Create Packaging for{" "}
                <span className="italic text-[#C7A86A] font-serif">
                  Your Brand.
                </span>
              </h1>

              {/* Supporting Subtitle */}
              <p className="font-sans text-[13px] sm:text-[13.5px] lg:text-[14px] text-[#FAF8F5]/85 font-light leading-relaxed max-w-[440px] mb-4 sm:mb-5">
                Tell us what you need—from custom boxes and bags to pouches, ribbons and gifting essentials.
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Primary Button: REQUEST A QUOTE */}
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 h-[38px] sm:h-[40px] px-5 sm:px-6 rounded-full text-xs font-semibold tracking-[0.12em] uppercase bg-[#C7A86A] text-[#0F2744] hover:bg-[#FAF8F5] transition-all duration-300 shadow-xs active:scale-95 whitespace-nowrap"
                >
                  <span>REQUEST A QUOTE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                {/* Secondary Button: CHAT ON WHATSAPP */}
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-[38px] sm:h-[40px] px-4 sm:px-5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase bg-transparent text-[#FAF8F5] border border-[#C7A86A] hover:bg-[#C7A86A]/15 transition-all duration-300 active:scale-95 whitespace-nowrap"
                >
                  <SiWhatsapp className="w-3.5 h-3.5 text-[#C7A86A]" />
                  <span>CHAT ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Hero Section (below 640px) — Solid deep navy background (#0F2744) */}
        <section className="block sm:hidden relative w-full h-[425px] xs:h-[445px] overflow-hidden bg-[#0F2744] text-[#FAF8F5] pt-7 xs:pt-8 pb-0">
          {/* Background image on mobile (scaled to show complete product arrangement with zero excess bottom space) */}
          <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
            <Image
              src="/assets/contactmp.webp"
              alt="Bespoke luxury packaging product collection by Casa Di Biz"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_top]"
            />
          </div>

          {/* Centred Text Block Layered ON TOP of navy background space (zero text overlap on products) */}
          <div className="relative z-10 px-5 xs:px-6 text-center flex flex-col items-center">
            {/* Main Headline */}
            <h1 className="font-display font-serif text-[26px] xs:text-[28px] leading-[1.18] tracking-tight text-[#FAF8F5] font-normal mb-2 text-center">
              Let&apos;s Create Packaging for{" "}
              <span className="italic text-[#C7A86A] font-serif">
                Your Brand.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="font-sans text-[13px] xs:text-[13.5px] text-[#FAF8F5]/85 font-light leading-relaxed max-w-[340px] mb-4 text-center">
              Tell us what you need—from custom boxes and bags to pouches, ribbons and gifting essentials.
            </p>

            {/* CTA Buttons side by side */}
            <div className="flex flex-row items-center justify-center gap-2 xs:gap-2.5 w-full mb-3 px-2">
              {/* Primary Button */}
              <a
                href="#enquiry-form"
                className="group inline-flex items-center justify-center gap-1.5 xs:gap-2 h-[38px] xs:h-[40px] px-3.5 xs:px-4 rounded-full text-[10.5px] xs:text-[11px] font-semibold tracking-[0.08em] xs:tracking-[0.1em] uppercase bg-[#C7A86A] text-[#0F2744] border border-[#D4B77D] hover:bg-[#FAF8F5] hover:border-[#FAF8F5] transition-all duration-300 shadow-[0_2px_8px_rgba(199,168,106,0.2)] hover:shadow-[0_4px_14px_rgba(199,168,106,0.35)] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="leading-none pt-[1px]">REQUEST A QUOTE</span>
                <ArrowRight className="w-3 h-3 xs:w-3.5 xs:h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 shrink-0" />
              </a>

              {/* Secondary Button */}
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 xs:gap-2 h-[38px] xs:h-[40px] px-3.5 xs:px-4 rounded-full text-[10.5px] xs:text-[11px] font-semibold tracking-[0.08em] xs:tracking-[0.1em] uppercase bg-[#0F2744]/40 text-[#FAF8F5] border border-[#C7A86A]/75 hover:bg-[#C7A86A]/15 hover:border-[#C7A86A] hover:text-[#FAF8F5] transition-all duration-300 shadow-[0_2px_6px_rgba(7,22,44,0.3)] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-[2px]"
              >
                <SiWhatsapp className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-[#C7A86A] transition-transform duration-300 group-hover:scale-110 shrink-0" />
                <span className="leading-none pt-[1px]">CHAT ON WHATSAPP</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. REQUEST A QUOTE — EMBEDDED TWO-PANEL FORM SECTION             */}
        {/* ================================================================ */}
        <section
          id="enquiry-form"
          className="relative w-full bg-[#0F2744] py-10 sm:py-12 lg:py-14 scroll-mt-6"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
            <RequestQuotePanel variant="embedded" product={productProp} />
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. CONTACT INFORMATION & ICONS SECTION                           */}
        {/* ================================================================ */}
        <section className="relative w-full bg-[#F6F0E8] py-12 sm:py-16 border-t border-[#C7A86A]/20 text-[#0F2744]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
            <div className="text-center mb-8 sm:mb-10">
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#C7A86A] font-semibold mb-2 block">
                GET IN TOUCH
              </span>
              <h2 className="font-display font-serif text-3xl sm:text-4xl md:text-[40px] text-[#0F2744] font-normal tracking-tight">
                We&apos;d love to hear from you
              </h2>
            </div>

            {/* 4 Luxury Contact Cards matching screenshot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Card 1: Call Us */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col justify-between hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <div className="flex flex-col items-center">
                  <Phone className="w-8 h-8 text-[#C7A86A] mb-3.5 stroke-[1.5]" />
                  <h3 className="font-display font-serif text-base sm:text-[17px] text-[#0F2744] font-medium tracking-wide uppercase">
                    CALL US
                  </h3>
                  <p className="mt-1 text-xs text-[#0F2744]/70 leading-relaxed">
                    Our team is here to help.
                  </p>
                  <p className="mt-2.5 text-sm sm:text-[15px] font-semibold text-[#0F2744] select-all">
                    {COMPANY.phone}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#C7A86A]/15 flex justify-center">
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] font-semibold text-[#C7A86A] hover:text-[#0F2744] transition-colors uppercase"
                  >
                    <span>CALL NOW</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 2: WhatsApp Us */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col justify-between hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <div className="flex flex-col items-center">
                  <SiWhatsapp className="w-8 h-8 text-[#C7A86A] mb-3.5" />
                  <h3 className="font-display font-serif text-base sm:text-[17px] text-[#0F2744] font-medium tracking-wide uppercase">
                    WHATSAPP US
                  </h3>
                  <p className="mt-1 text-xs text-[#0F2744]/70 leading-relaxed">
                    Quick enquiries and support.
                  </p>
                  <p className="mt-2.5 text-sm sm:text-[15px] font-semibold text-[#0F2744] select-all">
                    {COMPANY.phone}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#C7A86A]/15 flex justify-center">
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] font-semibold text-[#C7A86A] hover:text-[#0F2744] transition-colors uppercase"
                  >
                    <span>CHAT WITH US</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 3: Email Us */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col justify-between hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <div className="flex flex-col items-center">
                  <Mail className="w-8 h-8 text-[#C7A86A] mb-3.5 stroke-[1.5]" />
                  <h3 className="font-display font-serif text-base sm:text-[17px] text-[#0F2744] font-medium tracking-wide uppercase">
                    EMAIL US
                  </h3>
                  <p className="mt-1 text-xs text-[#0F2744]/70 leading-relaxed">
                    Send us your query.
                  </p>
                  <p className="mt-2.5 text-sm sm:text-[15px] font-semibold text-[#0F2744] select-all">
                    {COMPANY.email}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#C7A86A]/15 flex justify-center">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] font-semibold text-[#C7A86A] hover:text-[#0F2744] transition-colors uppercase"
                  >
                    <span>SEND EMAIL</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 4: Visit Us */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col justify-between hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <div className="flex flex-col items-center">
                  <MapPin className="w-8 h-8 text-[#C7A86A] mb-3.5 stroke-[1.5]" />
                  <h3 className="font-display font-serif text-base sm:text-[17px] text-[#0F2744] font-medium tracking-wide uppercase">
                    VISIT US
                  </h3>
                  <p className="mt-1 text-xs text-[#0F2744]/70 leading-relaxed">
                    Visit our studio in Dubai.
                  </p>
                  <p className="mt-2.5 text-sm sm:text-[15px] font-semibold text-[#0F2744]">
                    Al Quoz Industrial 3, Dubai
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#C7A86A]/15 flex justify-center">
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] font-semibold text-[#C7A86A] hover:text-[#0F2744] transition-colors uppercase"
                  >
                    <span>GET DIRECTIONS</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours Pill */}
            <div className="mt-7 sm:mt-8 flex items-center justify-center">
              <div className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-full bg-white border border-[#C7A86A]/25 text-[#0F2744] shadow-2xs text-center">
                <Clock className="w-4 h-4 text-[#C7A86A] shrink-0" strokeWidth={1.75} />
                <span className="text-xs sm:text-[13.5px] font-sans text-[#0F2744]/90 tracking-[0.02em]">
                  <strong className="font-semibold text-[#0F2744]">Business Hours:</strong> Monday – Saturday, 9:00 AM – 6:00 PM
                </span>
              </div>
            </div>

            {/* 3 Benefit Cards with Icons directly below Business Hours */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10 max-w-5xl mx-auto">
              {/* Benefit 1 */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col items-center hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <Gem className="w-9 h-9 text-[#C7A86A] mb-3.5 stroke-[1.5]" />
                <h4 className="font-display font-serif font-medium text-sm sm:text-[15px] uppercase tracking-wide text-[#0F2744]">
                  PACKAGING CONSULTATION
                </h4>
                <p className="mt-1.5 text-xs text-[#0F2744]/70 leading-relaxed">
                  Expert advice for your brand.
                </p>
              </div>

              {/* Benefit 2 */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col items-center hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <Settings className="w-9 h-9 text-[#C7A86A] mb-3.5 stroke-[1.5]" />
                <h4 className="font-display font-serif font-medium text-sm sm:text-[15px] uppercase tracking-wide text-[#0F2744]">
                  CUSTOMISATION SUPPORT
                </h4>
                <p className="mt-1.5 text-xs text-[#0F2744]/70 leading-relaxed">
                  Tailored to your needs.
                </p>
              </div>

              {/* Benefit 3 */}
              <div className="bg-white border border-[#C7A86A]/20 rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 text-center flex flex-col items-center hover:border-[#C7A86A]/50 hover:shadow-xs transition-all duration-300">
                <CheckCircle className="w-9 h-9 text-[#C7A86A] mb-3.5 stroke-[1.5]" />
                <h4 className="font-display font-serif font-medium text-sm sm:text-[15px] uppercase tracking-wide text-[#0F2744]">
                  CLEAR QUOTATION
                </h4>
                <p className="mt-1.5 text-xs text-[#0F2744]/70 leading-relaxed">
                  Transparent and competitive pricing.
                </p>
              </div>
            </div>

            {/* Embedded Google Maps Location Block (Preserved) */}
            <div className="max-w-5xl mx-auto mt-8 sm:mt-10 bg-white border border-[#C7A86A]/25 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2 text-[#0F2744]">
                  <MapPin className="w-4 h-4 text-[#C7A86A] shrink-0" strokeWidth={1.75} />
                  <span className="text-xs sm:text-sm font-medium tracking-wide">
                    CASA DI BIZ – {COMPANY.address}
                  </span>
                </div>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase font-semibold text-[#C7A86A] hover:text-[#0F2744] transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#C7A86A]/25 bg-[#07162C]">
                <iframe
                  title="CASA DI BIZ location map"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[220px] sm:h-[260px] lg:h-[290px] border-0 block"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. FREQUENTLY ASKED QUESTIONS (2-Column Desktop / 1-Column Mobile)*/}
        {/* ================================================================ */}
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
              {/* Left Column: 1st, 3rd, 5th questions (indices 0, 2, 4) */}
              <div className="space-y-4">
                {[0, 2, 4].map((i) => {
                  const f = FAQS[i];
                  const open = openFaq === i;
                  return (
                    <div
                      key={f.q}
                      className="bg-[#FAF8F5] border border-[#C7A86A]/20 rounded-xl p-4 sm:p-5 transition-all duration-300 hover:border-[#C7A86A]/45 shadow-2xs"
                    >
                      <button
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
                        <p className="text-xs sm:text-[13px] text-[#0F2744]/80 leading-relaxed pl-7">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: 2nd, 4th, 6th questions (indices 1, 3, 5) */}
              <div className="space-y-4">
                {[1, 3, 5].map((i) => {
                  const f = FAQS[i];
                  const open = openFaq === i;
                  return (
                    <div
                      key={f.q}
                      className="bg-[#FAF8F5] border border-[#C7A86A]/20 rounded-xl p-4 sm:p-5 transition-all duration-300 hover:border-[#C7A86A]/45 shadow-2xs"
                    >
                      <button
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
                        <p className="text-xs sm:text-[13px] text-[#0F2744]/80 leading-relaxed pl-7">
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
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={f.q}
                    className="bg-[#FAF8F5] border border-[#C7A86A]/20 rounded-xl p-4 transition-all duration-300 hover:border-[#C7A86A]/45 shadow-2xs"
                  >
                    <button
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
                      <p className="text-xs text-[#0F2744]/80 leading-relaxed pl-7">
                        {f.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <SiteFooter />

      {/* Dynamic Modal Support */}
      {formOpen && <EnquiryModal onClose={handleCloseModal} product={productProp} />}
    </div>
  );
}
