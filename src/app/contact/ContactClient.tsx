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
  UploadCloud,
  X,
  Check,
  FileText,
  Plus,
  Globe,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { PhoneInputField, formatFullInternationalPhone } from "@/components/PhoneInputField";
import { EnquiryModal } from "@/components/EnquiryModal";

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

interface UploadedFileItem {
  id: string;
  name: string;
  size: string;
  type: string;
}

const COLOR_MAP: Record<string, string> = {
  navy: "#0F2744",
  gold: "#C7A86A",
  black: "#111111",
  white: "#FFFFFF",
  cream: "#FAF8F5",
  beige: "#D8C8B4",
  burgundy: "#5B1425",
  "emerald green": "#0F4332",
  brown: "#4A2E1B",
  silver: "#D1D5DB",
};

const PRESET_COLORS = [
  { name: "Navy", hex: "#0F2744", border: false, darkCheck: false },
  { name: "Gold", hex: "#C7A86A", border: false, darkCheck: true },
  { name: "Black", hex: "#111111", border: false, darkCheck: false },
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 1 month",
  "Within 2 months",
  "Flexible / No specific deadline",
];

export default function ContactPage() {
  const searchParams = useSearchParams();
  const [formOpen, setFormOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    website: "",
    packaging: "",
    requirements: "",
    boxType: "",
    boxMaterial: "",
    boxFinishing: "",
    bagType: "",
    bagHandle: "",
    bagFinishing: "",
    pouchType: "",
    pouchClosure: "",
    pouchFinishing: "",
    ribbonType: "",
    ribbonWidth: "",
    ribbonFinishing: "",
    customType: "",
    length: "",
    width: "",
    height: "",
    unit: "cm",
    sizeNotes: "",
    estimatedQuantity: "",
    timeline: "",
  });
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [customColorPicker, setCustomColorPicker] = useState("#C7A86A");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const newItems: UploadedFileItem[] = Array.from(e.target.files).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
      size:
        file.size < 1024 * 1024
          ? `${(file.size / 1024).toFixed(1)} KB`
          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      type: file.type || file.name.split(".").pop() || "file",
    }));
    setUploadedFiles((prev) => [...prev, ...newItems]);
    e.target.value = "";
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (!e.dataTransfer.files || e.dataTransfer.files.length === 0) return;
    const newItems: UploadedFileItem[] = Array.from(e.dataTransfer.files).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
      size:
        file.size < 1024 * 1024
          ? `${(file.size / 1024).toFixed(1)} KB`
          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      type: file.type || file.name.split(".").pop() || "file",
    }));
    setUploadedFiles((prev) => [...prev, ...newItems]);
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const addCustomColor = (hex: string) => {
    const formatted = hex.toUpperCase();
    const label = `Custom (${formatted})`;
    if (!selectedColors.includes(label)) {
      setSelectedColors((prev) => [...prev, label]);
    }
  };

  const getColorHex = (c: string): string => {
    const lower = c.toLowerCase();
    if (COLOR_MAP[lower]) return COLOR_MAP[lower];
    const preset = PRESET_COLORS.find((p) => p.name.toLowerCase() === lower);
    if (preset) return preset.hex;
    const match = c.match(/#([0-9A-Fa-f]{3,8})/);
    if (match) return `#${match[1]}`;
    return "#C7A86A";
  };

  useEffect(() => {
    const enquiryParam = searchParams.get("enquiry");
    const windowEnquiry =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("enquiry")
        : null;

    if (enquiryParam === "open" || windowEnquiry === "open") {
      setFormOpen(true);
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const sizeParam = params.get("size") || searchParams.get("size");
      const productParam = params.get("product") || searchParams.get("product");

      if (sizeParam || productParam) {
        setFormData((prev) => ({
          ...prev,
          packaging: productParam ? "Bags" : prev.packaging,
          bagType: productParam === "Kraft Bag" ? "Paper Bags" : prev.bagType,
          requirements: [
            sizeParam ? `Size specification: ${sizeParam}` : "",
            productParam ? `Product: ${productParam}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }));
      }
    }
  }, [searchParams]);

  const handleOnPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.company.trim()) errors.company = "Please enter your company / brand.";
    if (!formData.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (!formData.timeline) {
      errors.timeline = "Please select your required timeline.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    let specs = "";
    if (formData.packaging === "Boxes") {
      specs = `\n- Box Type: ${formData.boxType || "N/A"}\n- Material/Covering: ${formData.boxMaterial || "N/A"}\n- Finishing: ${formData.boxFinishing || "N/A"}`;
    } else if (formData.packaging === "Bags") {
      specs = `\n- Bag Type: ${formData.bagType || "N/A"}\n- Handle: ${formData.bagHandle || "N/A"}\n- Finishing: ${formData.bagFinishing || "N/A"}`;
    } else if (formData.packaging === "Pouches") {
      specs = `\n- Pouch Type: ${formData.pouchType || "N/A"}\n- Closure: ${formData.pouchClosure || "N/A"}\n- Finishing: ${formData.pouchFinishing || "N/A"}`;
    } else if (formData.packaging === "Ribbons") {
      specs = `\n- Ribbon Type: ${formData.ribbonType || "N/A"}\n- Width: ${formData.ribbonWidth || "N/A"}\n- Finishing: ${formData.ribbonFinishing || "N/A"}`;
    } else if (formData.packaging === "Custom") {
      specs = `\n- Type of Packaging: ${formData.customType || "N/A"}`;
    }

    const fullPhone = formatFullInternationalPhone(formData.phone, "AE");

    // Format dimensions
    let dimensionsText = "";
    if (formData.length || formData.width || formData.height) {
      const parts = `${formData.length || "?"} × ${formData.width || "?"} × ${formData.height || "?"} ${formData.unit}`;
      dimensionsText = formData.sizeNotes ? `${parts} (${formData.sizeNotes})` : parts;
    } else if (formData.sizeNotes) {
      dimensionsText = formData.sizeNotes;
    }

    // Format colours
    const coloursText = selectedColors.length > 0 ? selectedColors.join(", ") : "None specified";

    // Format files
    const filesText =
      uploadedFiles.length > 0
        ? `${uploadedFiles.map((f) => `${f.name} (${f.size})`).join(", ")} [${uploadedFiles.length} file(s) attached - will share via chat]`
        : "None";

    const message =
      `New B2B Packaging Enquiry — CASA DI BIZ\n\n` +
      `👤 Contact & Brand Details:\n` +
      `• Name: ${formData.name.trim()}\n` +
      `• Company/Brand: ${formData.company.trim()}\n` +
      `• Email: ${formData.email.trim()}\n` +
      `• Phone/WhatsApp: ${fullPhone || "N/A"}\n` +
      `• Website: ${formData.website.trim() || "N/A"}\n\n` +
      `📦 Packaging Specifications:\n` +
      `• Packaging Required: ${formData.packaging || "General Packaging"}${specs}\n` +
      `• Estimated Quantity: ${formData.estimatedQuantity || "N/A"}\n` +
      `• Required Timeline: ${formData.timeline}\n\n` +
      `✨ Customization Options:\n` +
      `• Preferred Colour(s): ${coloursText}\n` +
      `• Estimated Dimensions: ${dimensionsText || "N/A"}\n` +
      `• Logo / References: ${filesText}\n\n` +
      `📝 Tell Us About Your Requirements:\n` +
      `${formData.requirements.trim() || "N/A"}`;

    setIsSubmittedSuccess(true);

    window.open(
      `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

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
        {/* 2. ENQUIRY FORM SECTION                                         */}
        {/* ================================================================ */}
        <section
          id="enquiry-form"
          className="relative w-full bg-[#0F2744] py-12 sm:py-14 lg:py-16 text-[#FAF8F5] scroll-mt-6"
        >
          <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
              {/* Left Column (5 cols / approx 42%) */}
              <div className="lg:col-span-5 flex flex-col text-left">
                <span className="text-[11px] tracking-[0.3em] uppercase text-[#C7A86A] font-semibold mb-2.5 block">
                  LET&apos;S CREATE
                </span>
                <h2 className="font-display font-serif text-3xl sm:text-4xl lg:text-[40px] text-[#FAF8F5] leading-[1.16] tracking-tight font-normal mb-3 sm:mb-4">
                  Tell us about your packaging.
                </h2>
                <p className="font-sans text-[14px] sm:text-[14.5px] text-[#FAF8F5]/80 leading-relaxed font-light mb-6">
                  Tell us what you&apos;re looking to create and we&apos;ll help shape the right packaging solution for your brand.
                </p>

                {/* Editorial Trust Highlights in Light / Off-White with Gold */}
                <div className="space-y-3.5 pt-4 border-t border-[#C7A86A]/20">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C7A86A]/20 text-[#C7A86A] flex items-center justify-center shrink-0 mt-0.5 border border-[#C7A86A]/35">
                      <span className="text-[10px] font-bold">✓</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#FAF8F5]/85 leading-snug">
                      Fast quotation and initial specification advice within 24 hours.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C7A86A]/20 text-[#C7A86A] flex items-center justify-center shrink-0 mt-0.5 border border-[#C7A86A]/35">
                      <span className="text-[10px] font-bold">✓</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#FAF8F5]/85 leading-snug">
                      Guidance on rigid boards, textured papers, foiling and inserts.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C7A86A]/20 text-[#C7A86A] flex items-center justify-center shrink-0 mt-0.5 border border-[#C7A86A]/35">
                      <span className="text-[10px] font-bold">✓</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#FAF8F5]/85 leading-snug">
                      Plain structural or branded pre-production samples before bulk run.
                    </p>
                  </div>
                </div>

                {/* Google Maps Container directly below benefit points */}
                <div className="mt-7 pt-5 border-t border-[#C7A86A]/20">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 text-[#FAF8F5]">
                      <MapPin className="w-4 h-4 text-[#C7A86A] shrink-0" strokeWidth={1.75} />
                      <span className="text-xs sm:text-[13px] font-medium tracking-wide">
                        CASA DI BIZ – Dubai, UAE
                      </span>
                    </div>
                    <a
                      href={mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase font-semibold text-[#C7A86A] hover:text-[#FAF8F5] transition-colors whitespace-nowrap"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-[#C7A86A]/30 shadow-md bg-[#07162C]">
                    <iframe
                      title="CASA DI BIZ location map"
                      src={mapSrc}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-[190px] sm:h-[210px] lg:h-[230px] border-0 block"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>

              {/* Right Column — Warm Beige Form Card (7 cols / approx 58%) */}
              <div className="lg:col-span-7 bg-[#F6F0E8] p-6 sm:p-8 lg:p-10 rounded-2xl border border-[#C7A86A]/35 shadow-lg text-[#0F2744]">
                <form onSubmit={handleOnPageSubmit} className="space-y-6 sm:space-y-7">
                  
                  {/* GROUP 1: BRAND / CONTACT DETAILS */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-1.5 border-b border-[#0F2744]/15">
                      <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                        1. Contact & Brand Details
                      </span>
                      <span className="text-[10px] text-[#0F2744]/60 tracking-wider">
                        * Required fields
                      </span>
                    </div>

                    {/* Row 1: Name & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          YOUR NAME *
                        </span>
                        <input
                          type="text"
                          className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          placeholder="Full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                        {formErrors.name && (
                          <span className="mt-1.5 block text-xs text-red-600">{formErrors.name}</span>
                        )}
                      </label>

                      <label className="block">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          COMPANY / BRAND *
                        </span>
                        <input
                          type="text"
                          className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          placeholder="Brand or company name"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          required
                        />
                        {formErrors.company && (
                          <span className="mt-1.5 block text-xs text-red-600">{formErrors.company}</span>
                        )}
                      </label>
                    </div>

                    {/* Row 2: Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          EMAIL ADDRESS *
                        </span>
                        <input
                          type="email"
                          className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          placeholder="you@brand.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                        {formErrors.email && (
                          <span className="mt-1.5 block text-xs text-red-600">{formErrors.email}</span>
                        )}
                      </label>

                      <div>
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          PHONE / WHATSAPP
                        </span>
                        <PhoneInputField
                          variant="underline"
                          value={formData.phone}
                          onChange={(phone) => setFormData({ ...formData, phone })}
                          placeholder="50 000 0000"
                          error={formErrors.phone}
                        />
                      </div>
                    </div>

                    {/* Row 3: Website URL (Optional) */}
                    <div>
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          WEBSITE URL (OPTIONAL)
                        </span>
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition pr-8"
                            placeholder="https://www.yourbrand.com"
                            value={formData.website}
                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          />
                          <Globe className="w-4 h-4 text-[#0F2744]/35 absolute right-1 pointer-events-none" />
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* GROUP 2: PACKAGING TYPE & SPECIFICATIONS */}
                  <div className="space-y-4 pt-2">
                    <div className="pb-1.5 border-b border-[#0F2744]/15">
                      <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                        2. Packaging Type & Specifications
                      </span>
                    </div>

                    <div>
                      <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-2 uppercase">
                        PACKAGING REQUIRED
                      </span>
                      <div className="flex flex-wrap gap-2 sm:gap-2.5">
                        {["Boxes", "Bags", "Pouches", "Ribbons", "Custom"].map((opt) => {
                          const isSelected = formData.packaging === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  packaging: isSelected ? "" : opt,
                                  boxType: "",
                                  boxMaterial: "",
                                  boxFinishing: "",
                                  bagType: "",
                                  bagHandle: "",
                                  bagFinishing: "",
                                  pouchType: "",
                                  pouchClosure: "",
                                  pouchFinishing: "",
                                  ribbonType: "",
                                  ribbonWidth: "",
                                  ribbonFinishing: "",
                                  customType: "",
                                })
                              }
                              className={`px-4 py-1.5 sm:py-2 border text-[11px] tracking-wider uppercase transition-all duration-200 font-semibold rounded-full cursor-pointer ${
                                isSelected
                                  ? "border-[#0F2744] bg-[#0F2744] text-[#FAF8F5] shadow-xs"
                                  : "border-[#0F2744]/25 hover:border-[#0F2744] text-[#0F2744] bg-[#FAF8F5]"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dynamic Fields Based on Selection */}
                    {formData.packaging && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-3.5 sm:pt-4 border-t border-[#C7A86A]/20 animate-fade-up">
                        {formData.packaging === "Boxes" && (
                          <>
                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                BOX TYPE
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.boxType}
                                onChange={(e) => setFormData({ ...formData, boxType: e.target.value })}
                              >
                                <option value="">Select Box</option>
                                {[
                                  "Ring Box",
                                  "Earring Box",
                                  "Pendant Box",
                                  "Chain Box",
                                  "Bracelet Box",
                                  "Necklace Box",
                                  "Set Box",
                                ].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                MATERIAL / COVERING
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.boxMaterial}
                                onChange={(e) => setFormData({ ...formData, boxMaterial: e.target.value })}
                              >
                                <option value="">Select material</option>
                                {[
                                  "Special Paper",
                                  "Ribbed Texture",
                                  "Soft Touch",
                                  "Micro Fiber",
                                  "Premium Micro Fiber",
                                  "Leather",
                                  "Velvet",
                                  "Suede",
                                  "Premium Suede",
                                  "Blue Glossy Finish",
                                  "Crocodile Finish",
                                  "Matt Grey Paint",
                                ].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block sm:col-span-2">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                FINISHING
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.boxFinishing}
                                onChange={(e) => setFormData({ ...formData, boxFinishing: e.target.value })}
                              >
                                <option value="">Select finishing</option>
                                {[
                                  "Gold Foiling",
                                  "Silver Foiling",
                                  "Blind Debossing",
                                  "Metallic Sticker",
                                ].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </>
                        )}

                        {formData.packaging === "Bags" && (
                          <>
                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                BAG TYPE
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.bagType}
                                onChange={(e) => setFormData({ ...formData, bagType: e.target.value })}
                              >
                                <option value="">Select type</option>
                                {[
                                  "Kraft Bags",
                                  "Special Paper Bags",
                                  "White Card Bags",
                                  "White Card Texture Bags",
                                ].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                HANDLE
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.bagHandle}
                                onChange={(e) => setFormData({ ...formData, bagHandle: e.target.value })}
                              >
                                <option value="">Select handle</option>
                                {["Rope", "Ribbon", "Other"].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block sm:col-span-2">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                FINISHING
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.bagFinishing}
                                onChange={(e) => setFormData({ ...formData, bagFinishing: e.target.value })}
                              >
                                <option value="">Select finishing</option>
                                {["Printing", "Foil Stamping", "Embossing", "Custom"].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </>
                        )}

                        {formData.packaging === "Pouches" && (
                          <>
                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                POUCH TYPE
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.pouchType}
                                onChange={(e) => setFormData({ ...formData, pouchType: e.target.value })}
                              >
                                <option value="">Select type</option>
                                {[
                                  "Cotton/Nylon",
                                  "Sheer Organza",
                                  "Woven Satin",
                                  "Double Faced Satin",
                                  "Matte Grosgrain",
                                ].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                CLOSURE
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.pouchClosure}
                                onChange={(e) => setFormData({ ...formData, pouchClosure: e.target.value })}
                              >
                                <option value="">Select closure</option>
                                {["Drawstring", "Ribbon", "Custom"].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block sm:col-span-2">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                FINISHING
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.pouchFinishing}
                                onChange={(e) => setFormData({ ...formData, pouchFinishing: e.target.value })}
                              >
                                <option value="">Select finishing</option>
                                {["Printing", "Foil", "Embroidery", "Custom"].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </>
                        )}

                        {formData.packaging === "Ribbons" && (
                          <>
                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                RIBBON TYPE
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.ribbonType}
                                onChange={(e) => setFormData({ ...formData, ribbonType: e.target.value })}
                              >
                                <option value="">Select type</option>
                                {[
                                  "Cotton/Nylon Blend",
                                  "Matte Grosgrain",
                                  "Woven Edge Polyester Satin",
                                  "Sheer Organza",
                                ].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <label className="block">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                WIDTH
                              </span>
                              <input
                                type="text"
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                                placeholder="e.g. 25mm"
                                value={formData.ribbonWidth}
                                onChange={(e) => setFormData({ ...formData, ribbonWidth: e.target.value })}
                              />
                            </label>

                            <label className="block sm:col-span-2">
                              <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                                FINISHING
                              </span>
                              <select
                                className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                                value={formData.ribbonFinishing}
                                onChange={(e) => setFormData({ ...formData, ribbonFinishing: e.target.value })}
                              >
                                <option value="">Select finishing</option>
                                {["Printing", "Foil", "Custom"].map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </>
                        )}

                        {formData.packaging === "Custom" && (
                          <label className="block sm:col-span-2">
                            <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                              TYPE OF PACKAGING
                            </span>
                            <input
                              type="text"
                              className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                              placeholder="e.g. Luxury Gift Set, Presentation Box"
                              value={formData.customType}
                              onChange={(e) => setFormData({ ...formData, customType: e.target.value })}
                            />
                          </label>
                        )}
                      </div>
                    )}
                  </div>

                  {/* GROUP 3: CUSTOMIZATION OPTIONS (COLOURS, DIMENSIONS, LOGO) */}
                  <div className="space-y-5 pt-2">
                    <div className="pb-1.5 border-b border-[#0F2744]/15">
                      <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                        3. Customization Details
                      </span>
                    </div>

                    {/* 3.1 PREFERRED COLOUR(S) */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 uppercase">
                          PREFERRED COLOUR(S) (OPTIONAL)
                        </span>
                        <span className="text-[10px] text-[#0F2744]/60">
                          {selectedColors.length > 0
                            ? `${selectedColors.length} selected`
                            : "Select one or more"}
                        </span>
                      </div>

                      {/* Swatches Grid */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#0F2744]/15">
                        {PRESET_COLORS.map((color) => {
                          const isSelected = selectedColors.includes(color.name);
                          return (
                            <button
                              key={color.name}
                              type="button"
                              onClick={() => toggleColor(color.name)}
                              title={color.name}
                              aria-label={color.name}
                              className={`group relative w-7 h-7 sm:w-8 sm:h-8 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center shrink-0 ${
                                color.border ? "border border-[#0F2744]/25" : ""
                              } ${
                                isSelected
                                  ? "ring-2 ring-offset-2 ring-[#0F2744] scale-105 shadow-xs"
                                  : "hover:scale-105"
                              }`}
                              style={{ backgroundColor: color.hex }}
                            >
                              {isSelected && (
                                <Check
                                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] ${
                                    color.darkCheck ? "text-[#0F2744]" : "text-white"
                                  }`}
                                />
                              )}
                              {/* Hover Tooltip */}
                              <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[9.5px] font-medium bg-[#0F2744] text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 shadow-xs">
                                {color.name}
                              </span>
                            </button>
                          );
                        })}

                        {/* Custom Color Swatch with Native Color Picker */}
                        <div className="relative group flex items-center justify-center">
                          <button
                            type="button"
                            title="Pick custom colour"
                            aria-label="Pick custom colour"
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-dashed border-[#C7A86A] bg-white flex items-center justify-center cursor-pointer hover:border-[#0F2744] transition-all hover:scale-105"
                            style={{
                              background:
                                "conic-gradient(from 180deg at 50% 50%, #FF0000 0deg, #FFFF00 60deg, #00FF00 120deg, #00FFFF 180deg, #0000FF 240deg, #FF00FF 300deg, #FF0000 360deg)",
                            }}
                          >
                            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/85 flex items-center justify-center">
                              <Plus className="w-3 h-3 text-[#0F2744]" />
                            </span>
                          </button>
                          <input
                            type="color"
                            value={customColorPicker}
                            onChange={(e) => {
                              const val = e.target.value.toUpperCase();
                              setCustomColorPicker(val);
                              addCustomColor(val);
                            }}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            title="Choose custom colour"
                          />
                          <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[9.5px] font-medium bg-[#0F2744] text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 shadow-xs">
                            Custom Colour
                          </span>
                        </div>
                      </div>

                      {/* Display Selected Colours Chips */}
                      {selectedColors.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-1">
                          {selectedColors.map((col) => (
                            <span
                              key={col}
                              className="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FAF8F5] border border-[#0F2744]/20 text-[#0F2744] shadow-2xs"
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                                style={{ backgroundColor: getColorHex(col) }}
                              />
                              <span>{col}</span>
                              <button
                                type="button"
                                onClick={() => toggleColor(col)}
                                className="p-0.5 rounded-full hover:bg-black/10 hover:text-red-600 transition cursor-pointer"
                                aria-label={`Remove ${col}`}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 3.2 ESTIMATED DIMENSIONS / SIZE (OPTIONAL) */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 uppercase">
                          ESTIMATED DIMENSIONS / SIZE (OPTIONAL)
                        </span>
                        <span className="text-[10px] text-[#0F2744]/60">
                          L × W × H
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-3 rounded-xl bg-[#FAF8F5] border border-[#0F2744]/15">
                        <label className="block">
                          <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                            Length
                          </span>
                          <input
                            type="text"
                            placeholder="e.g. 15"
                            value={formData.length}
                            onChange={(e) => setFormData({ ...formData, length: e.target.value })}
                            className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-1.5 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                            Width
                          </span>
                          <input
                            type="text"
                            placeholder="e.g. 10"
                            value={formData.width}
                            onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                            className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-1.5 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                            Height
                          </span>
                          <input
                            type="text"
                            placeholder="e.g. 5"
                            value={formData.height}
                            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                            className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-1.5 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                            Unit
                          </span>
                          <select
                            value={formData.unit}
                            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                            className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-1.5 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none"
                          >
                            <option value="cm">cm</option>
                            <option value="mm">mm</option>
                            <option value="inches">inches</option>
                          </select>
                        </label>
                      </div>

                      {/* Optional additional size details / notes */}
                      <div className="mt-2">
                        <input
                          type="text"
                          placeholder="Additional size notes (e.g. insert depth, bottle diameter, or not sure of exact dimensions)"
                          value={formData.sizeNotes}
                          onChange={(e) => setFormData({ ...formData, sizeNotes: e.target.value })}
                          className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-1.5 outline-none text-xs text-[#0F2744] placeholder-[#0F2744]/40 transition"
                        />
                      </div>
                    </div>

                    {/* 3.3 LOGO / REFERENCE UPLOAD (OPTIONAL) */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 uppercase">
                          UPLOAD LOGO OR REFERENCE (OPTIONAL)
                        </span>
                        {uploadedFiles.length > 0 && (
                          <span className="text-[10px] text-[#0F2744]/60">
                            {uploadedFiles.length} file{uploadedFiles.length > 1 ? "s" : ""} added
                          </span>
                        )}
                      </div>

                      {/* Upload Drag & Drop Zone */}
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleFileDrop}
                        className={`relative border-2 border-dashed rounded-xl p-4 sm:p-5 text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-1.5 group ${
                          isDragging
                            ? "border-[#0F2744] bg-[#0F2744]/5 scale-[0.99]"
                            : "border-[#C7A86A]/50 hover:border-[#C7A86A] bg-[#FAF8F5]/80 hover:bg-[#FAF8F5]"
                        }`}
                      >
                        <input
                          type="file"
                          multiple
                          accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.svg,image/png,image/jpeg,application/pdf"
                          onChange={handleFileUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                        />
                        <UploadCloud className="w-6 h-6 text-[#C7A86A] group-hover:scale-110 transition-transform duration-200" />
                        <p className="text-xs font-semibold text-[#0F2744]">
                          Click to upload or drag & drop files
                        </p>
                        <p className="text-[10.5px] text-[#0F2744]/60 max-w-sm">
                          Brand logos, artwork, reference photos, or design inspirations (PNG, JPG, PDF, AI, EPS, SVG)
                        </p>
                      </div>

                      {/* Uploaded File List */}
                      {uploadedFiles.length > 0 && (
                        <div className="mt-2.5 space-y-1.5">
                          {uploadedFiles.map((file) => (
                            <div
                              key={file.id}
                              className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#FAF8F5] border border-[#0F2744]/15 rounded-lg text-xs text-[#0F2744]"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <FileText className="w-3.5 h-3.5 text-[#C7A86A] shrink-0" />
                                <span className="font-medium truncate text-[11.5px]">{file.name}</span>
                                <span className="text-[10px] text-[#0F2744]/50 shrink-0">({file.size})</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveFile(file.id)}
                                className="p-1 rounded-full text-[#0F2744]/60 hover:text-red-600 hover:bg-black/5 transition cursor-pointer shrink-0"
                                aria-label={`Remove ${file.name}`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* GROUP 4: TIMELINE & QUANTITY */}
                  <div className="space-y-4 pt-2">
                    <div className="pb-1.5 border-b border-[#0F2744]/15">
                      <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                        4. Timeline & Quantity
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      {/* Estimated Quantity */}
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          ESTIMATED QUANTITY (OPTIONAL)
                        </span>
                        <input
                          type="text"
                          className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition"
                          placeholder="e.g. 1,000+ units (MOQ above 1,000)"
                          value={formData.estimatedQuantity}
                          onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                        />
                      </label>

                      {/* Required Timeline (Mandatory) */}
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                          REQUIRED TIMELINE *
                        </span>
                        <select
                          className={`w-full border-b ${
                            formErrors.timeline ? "border-red-600" : "border-[#0F2744]/25"
                          } focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] transition cursor-pointer rounded-none`}
                          value={formData.timeline}
                          onChange={(e) => {
                            setFormData({ ...formData, timeline: e.target.value });
                            if (formErrors.timeline) {
                              setFormErrors((prev) => {
                                const next = { ...prev };
                                delete next.timeline;
                                return next;
                              });
                            }
                          }}
                          required
                        >
                          <option value="">Select required timeline *</option>
                          {TIMELINE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {formErrors.timeline && (
                          <span className="mt-1.5 block text-xs text-red-600">{formErrors.timeline}</span>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* GROUP 5: ADDITIONAL NOTES */}
                  <div className="space-y-4 pt-2">
                    <div className="pb-1.5 border-b border-[#0F2744]/15">
                      <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                        5. Additional Notes
                      </span>
                    </div>

                    <label className="block">
                      <span className="block text-[10px] tracking-[0.2em] font-semibold text-[#0F2744]/75 mb-1 uppercase">
                        TELL US ABOUT YOUR REQUIREMENTS (OPTIONAL)
                      </span>
                      <textarea
                        rows={3}
                        className="w-full border-b border-[#0F2744]/25 focus:border-[#C7A86A] bg-transparent py-2 outline-none text-sm text-[#0F2744] placeholder-[#0F2744]/40 transition resize-none"
                        placeholder="Special finishes, target delivery dates, custom inserts, or any other details..."
                        value={formData.requirements}
                        onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      />
                    </label>
                  </div>

                  {/* Submission Feedback & Buttons */}
                  <div className="space-y-4 pt-3">
                    {isSubmittedSuccess && (
                      <div className="p-3.5 rounded-xl bg-[#0F2744] text-[#FAF8F5] border border-[#C7A86A] flex items-start gap-2.5 animate-fade-up">
                        <CheckCircle className="w-4 h-4 text-[#C7A86A] shrink-0 mt-0.5" />
                        <div className="text-xs leading-relaxed">
                          <p className="font-semibold text-[#C7A86A]">Enquiry Prepared Successfully!</p>
                          <p className="text-[#FAF8F5]/85">
                            Your WhatsApp conversation should open automatically. If not, click below to send your details.
                          </p>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-[#C7A86A] text-[#0F2744] hover:bg-[#0F2744] hover:text-[#FAF8F5] transition-all duration-300 text-xs font-semibold tracking-[0.16em] py-3.5 rounded-full uppercase flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-[0.99]"
                    >
                      <span>SEND ENQUIRY</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="pt-3 border-t border-[#C7A86A]/20 text-center flex flex-col items-center gap-1.5 animate-fade-up">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#0F2744]/65 font-medium">
                        Prefer a quick conversation?
                      </p>
                      <a
                        href={`https://wa.me/${COMPANY.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0F2744] hover:text-[#C7A86A] transition-colors"
                      >
                        <SiWhatsapp className="w-3.5 h-3.5 text-[#C7A86A]" />
                        <span>CHAT ON WHATSAPP →</span>
                      </a>
                    </div>
                  </div>
                </form>
              </div>
            </div>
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
