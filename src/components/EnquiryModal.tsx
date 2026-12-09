"use client";

import { useEffect, useId, useState } from "react";
import {
  Mail,
  Phone,
  X,
  UploadCloud,
  Check,
  FileText,
  Plus,
  CheckCircle,
  Gem,
  Zap,
  Headphones,
  Handshake,
  Palette,
  Send,
  Lock,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { PhoneInputField, formatFullInternationalPhone } from "@/components/PhoneInputField";
import { saveEnquiryToStorage } from "@/utils/enquiryStorage";

export const COMPANY = {
  phone: "+971 563374248",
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

export const ENQUIRY_PRODUCT_CATEGORIES = [
  "Jewellery Boxes",
  "Corporate Boxes",
  "Bags",
  "Pouches",
  "Ribbons",
  "Wraps",
  "Wedding Collections",
  "Gifting Essentials",
  "Jewellery Storage & Travel Cases",
  "Other",
];

export const MATERIAL_OPTIONS = [
  "Rigid Board",
  "Special Paper",
  "Kraft Paper",
  "White Art Card",
  "Textured Paper",
  "Soft Touch",
  "Velvet",
  "Hairy Velvet",
  "Suede",
  "Premium Suede",
  "Micro Fiber",
  "Premium Micro Fiber",
  "Satin",
  "Double Faced Satin",
  "Grosgrain",
  "Cotton / Nylon",
  "Sheer Organza",
  "Leather / Leatherette",
  "Crocodile Finish",
  "Custom / Need Guidance",
];

export const DELIVERY_LOCATIONS = [
  "Dubai, UAE",
  "Abu Dhabi, UAE",
  "Sharjah / Northern Emirates, UAE",
  "Saudi Arabia (KSA)",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "United Kingdom / Europe",
  "United States / Canada",
  "Other International",
];

export const BUDGET_RANGES = [
  "Under AED 2,500",
  "AED 2,500 – 5,000",
  "AED 5,000 – 15,000",
  "AED 15,000 – 30,000",
  "AED 30,000+",
  "Flexible / Need Quotation",
];

const CONTACT_TIMES = [
  "Anytime",
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 4 PM)",
  "Evening (4 PM – 7 PM)",
];

export const TIMELINE_OPTIONS = [
  "Urgent",
  "Within 2 weeks",
  "Within 1 month",
  "Flexible",
];

const BRANDING_OPTIONS = ["Yes", "No", "Not Sure"] as const;

const CONTACT_METHODS = ["WhatsApp", "Call", "Email"] as const;
type ContactMethod = (typeof CONTACT_METHODS)[number];

export const COLOR_MAP: Record<string, string> = {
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

export const PRESET_COLORS = [
  { name: "Navy", hex: "#0F2744", border: false, darkCheck: false },
  { name: "Gold", hex: "#C7A86A", border: false, darkCheck: true },
  { name: "Black", hex: "#111111", border: false, darkCheck: false },
];

const WHY_CHOOSE_ITEMS = [
  { label: "Custom Luxury Packaging", icon: Gem },
  { label: "Low MOQ Options", icon: Zap },
  { label: "Dubai-Based Support", icon: Headphones },
  { label: "Fast Quotation", icon: Handshake },
  { label: "Branding & Printing Support", icon: Palette },
];

export interface UploadedFileItem {
  id: string;
  name: string;
  size: string;
  type: string;
  file?: File;
}

export interface ProductEnquiryData {
  productName?: string;
  category?: string;
  material?: string;
  variantOrSize?: string;
  color?: string;
  productUrl?: string;
  specifications?: Record<string, string | undefined>;
}

export interface EnquiryModalProps {
  onClose: () => void;
  product?: ProductEnquiryData;
  initialCategory?: string;
}

export interface RequestQuotePanelProps {
  variant?: "modal" | "embedded" | "form-only";
  onClose?: () => void;
  product?: ProductEnquiryData;
  initialCategory?: string;
  showLocationMap?: boolean;
}

export type EnquiryFormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterestedIn: string;
  estimatedQuantity: string;
  sizeDimensions: string;
  preferredMaterial: string;
  brandingRequired: string;
  deliveryLocation: string;
  timeline: string;
  estimatedBudget: string;
  bestTimeToContact: string;
  preferredContactMethod: ContactMethod;
  additionalInfo: string;
};

const normalizeCategory = (cat?: string): string => {
  if (!cat) return "";
  const lower = cat.toLowerCase();
  if (
    lower.includes("ring") ||
    lower.includes("earring") ||
    lower.includes("pendant") ||
    lower.includes("necklace") ||
    lower.includes("bangle") ||
    lower.includes("bracelet") ||
    lower.includes("chain") ||
    lower.includes("jewellery-box") ||
    lower.includes("jewellery box") ||
    lower === "boxes"
  ) {
    return "Jewellery Boxes";
  }
  if (lower.includes("corporate")) {
    return "Corporate Boxes";
  }
  if (lower.includes("bag")) {
    return "Bags";
  }
  if (lower.includes("pouch")) {
    return "Pouches";
  }
  if (lower.includes("ribbon")) {
    return "Ribbons";
  }
  if (lower.includes("wrap")) {
    return "Wraps";
  }
  if (lower.includes("wedding")) {
    return "Wedding Collections";
  }
  if (
    lower.includes("gifting") ||
    lower.includes("tissue") ||
    lower.includes("sticker") ||
    lower.includes("card") ||
    lower.includes("filler")
  ) {
    return "Gifting Essentials";
  }
  if (lower.includes("storage") || lower.includes("travel case")) {
    return "Jewellery Storage & Travel Cases";
  }
  return cat;
};

export function RequestQuotePanel({
  variant = "modal",
  onClose,
  product,
  initialCategory,
  showLocationMap = false,
}: RequestQuotePanelProps) {
  const uid = useId();
  const isModal = variant === "modal";
  const isFormOnly = variant === "form-only";
  const headingId = isModal ? "enquiry-modal-title" : `enquiry-title-${uid}`;
  const waveGradientId = `quoteLeftGoldWave-${uid}`;

  const [form, setForm] = useState<EnquiryFormState>(() => {
    const matchedCategory = normalizeCategory(product?.category || initialCategory);
    return {
      name: "",
      company: "",
      email: "",
      phone: "",
      productInterestedIn: matchedCategory || "",
      estimatedQuantity: "",
      sizeDimensions: product?.variantOrSize || "",
      preferredMaterial: product?.material || "",
      brandingRequired: "",
      deliveryLocation: "",
      timeline: "",
      estimatedBudget: "",
      bestTimeToContact: "",
      preferredContactMethod: "WhatsApp",
      additionalInfo: "",
    };
  });

  const [selectedColors, setSelectedColors] = useState<string[]>(() => {
    if (product?.color) return [product.color];
    return [];
  });
  const [customColorPicker, setCustomColorPicker] = useState("#C7A86A");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});

  // Sync product prefill if URL searchParams populate after initial render on /contact
  useEffect(() => {
    if (!product && !initialCategory) return;
    const matchedCategory = normalizeCategory(product?.category || initialCategory);
    setForm((prev) => ({
      ...prev,
      productInterestedIn: prev.productInterestedIn || matchedCategory || "",
      sizeDimensions: prev.sizeDimensions || product?.variantOrSize || "",
      preferredMaterial: prev.preferredMaterial || product?.material || "",
    }));
    if (product?.color) {
      setSelectedColors((prev) =>
        prev.includes(product.color!) ? prev : [...prev, product.color!]
      );
    }
  }, [product, initialCategory]);

  const set = <K extends keyof EnquiryFormState>(k: K, v: EnquiryFormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[k];
        return next;
      });
    }
  };

  const addFiles = (files: FileList) => {
    const newItems: UploadedFileItem[] = Array.from(files).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
      size:
        file.size < 1024 * 1024
          ? `${(file.size / 1024).toFixed(1)} KB`
          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      type: file.type || file.name.split(".").pop() || "file",
      file,
    }));
    setUploadedFiles((prev) => [...prev, ...newItems]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    addFiles(e.target.files);
    e.target.value = "";
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (!e.dataTransfer.files || e.dataTransfer.files.length === 0) return;
    addFiles(e.dataTransfer.files);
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

  function validate() {
    const e: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!form.name.trim()) {
      e.name = "Please enter your name.";
    } else if (form.name.trim().length > 100) {
      e.name = "Name must be under 100 characters.";
    }

    if (!form.phone.trim()) {
      e.phone = "Please enter your Phone / WhatsApp number.";
    } else if (!/^[+()\-\s\d]{7,20}$/.test(form.phone.trim())) {
      e.phone = "Enter a valid phone number (e.g. +971 50 123 4567).";
    }

    if (!form.email.trim()) {
      e.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = "Enter a valid email address.";
    }

    if (!form.productInterestedIn) {
      e.productInterestedIn = "Please select a product category.";
    }

    if (!form.estimatedQuantity.trim()) {
      e.estimatedQuantity = "Please provide an estimated quantity.";
    }

    if (!form.deliveryLocation) {
      e.deliveryLocation = "Please select your delivery location.";
    }

    if (!form.timeline) {
      e.timeline = "Please select when you need it.";
    }

    if (!form.preferredContactMethod) {
      e.preferredContactMethod = "Please choose a preferred contact method.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const buildMessage = (refId?: string) => {
    const coloursText = selectedColors.length > 0 ? selectedColors.join(", ") : "";
    const filesText =
      uploadedFiles.length > 0
        ? `${uploadedFiles.map((f) => `${f.name} (${f.size})`).join(", ")} [${uploadedFiles.length} file(s) attached - saved in enquiry storage]`
        : "";

    const rows: [string, string][] = [];

    if (refId) {
      rows.push(["Enquiry Reference", refId]);
    }

    if (product?.productName) {
      rows.push(["Product", product.productName]);
    }

    rows.push(
      ["Product Category", form.productInterestedIn || product?.category || ""],
      ["Preferred Material", form.preferredMaterial || product?.material || ""]
    );

    if (product?.variantOrSize && product.variantOrSize !== form.sizeDimensions) {
      rows.push(["Selected Size / Variant", product.variantOrSize]);
    }
    if (product?.color) {
      rows.push(["Selected Colour", product.color]);
    }

    if (product?.specifications) {
      for (const [key, val] of Object.entries(product.specifications)) {
        if (val && val.trim()) {
          rows.push([key, val.trim()]);
        }
      }
    }

    if (product?.productUrl) {
      rows.push(["Product Page", product.productUrl]);
    }

    rows.push(
      ["Customer Name", form.name],
      ["Company Name", form.company],
      ["Email Address", form.email],
      ["Phone / WhatsApp Number", formatFullInternationalPhone(form.phone, "AE")],
      ["Estimated Quantity", form.estimatedQuantity],
      ["Size / Dimensions", form.sizeDimensions],
      ["Branding / Printing Required", form.brandingRequired],
      ["Preferred Colour(s)", coloursText],
      ["Delivery Location", form.deliveryLocation],
      ["Required Timeline", form.timeline],
      ["Estimated Budget", form.estimatedBudget],
      ["Best Time to Contact", form.bestTimeToContact],
      ["Preferred Contact Method", form.preferredContactMethod],
      ["Uploaded Files", filesText],
      ["Additional Information", form.additionalInfo]
    );

    const body = rows
      .filter(([, v]) => v && v.trim())
      .map(([k, v]) => `• ${k}: ${v.trim()}`)
      .join("\n");

    return `New Quote Request — CASA DI BIZ\n\n${body}`;
  };

  const openWhatsAppWithEnquiry = (refId?: string) => {
    const message = buildMessage(refId);
    const whatsappNum = COMPANY.whatsapp.replace(/\D/g, "");
    window.open(
      `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const openEmailWithEnquiry = (refId?: string) => {
    const message = buildMessage(refId);
    const subjectPrefix = product?.productName ? `${product.productName} — ` : "";
    const subject = `Quote Request: ${subjectPrefix}${form.company.trim() || form.name.trim()}${
      refId ? ` [${refId}]` : ""
    }`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    let refId = "";
    const storageChannel: "whatsapp" | "email" | "form" =
      form.preferredContactMethod === "Email" ? "email" : "whatsapp";

    try {
      const rawFiles = uploadedFiles
        .map((f) => f.file)
        .filter((f): f is File => f !== undefined);

      const record = await saveEnquiryToStorage({
        name: form.name.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: formatFullInternationalPhone(form.phone, "AE"),
        productCategory: form.productInterestedIn,
        preferredMaterial: form.preferredMaterial.trim(),
        estimatedQuantity: form.estimatedQuantity.trim(),
        sizeDimensions: form.sizeDimensions.trim(),
        brandingRequired: form.brandingRequired,
        deliveryLocation: form.deliveryLocation,
        requiredTimeline: form.timeline,
        estimatedBudget: form.estimatedBudget,
        bestTimeToContact: form.bestTimeToContact,
        preferredContactMethod: form.preferredContactMethod,
        preferredColors: selectedColors,
        additionalInfo: form.additionalInfo.trim(),
        files: uploadedFiles.map((f) => ({
          id: f.id,
          name: f.name,
          size: f.size,
          type: f.type,
          uploadedAt: new Date().toISOString(),
        })),
        rawFiles,
        submissionChannel: storageChannel,
      });

      refId = record.referenceId;
      setSubmittedRef(record.referenceId);
    } catch (err) {
      console.warn("Storage warning:", err);
    } finally {
      setIsSubmitting(false);
    }

    if (form.preferredContactMethod === "Email") {
      openEmailWithEnquiry(refId);
    } else {
      openWhatsAppWithEnquiry(refId);
    }
  };

  const categoriesList =
    product?.category && !ENQUIRY_PRODUCT_CATEGORIES.includes(product.category)
      ? [product.category, ...ENQUIRY_PRODUCT_CATEGORIES]
      : ENQUIRY_PRODUCT_CATEGORIES;

  const materialsList =
    product?.material && !MATERIAL_OPTIONS.includes(product.material)
      ? [product.material, ...MATERIAL_OPTIONS]
      : MATERIAL_OPTIONS;

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&z=14&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapQuery)}`;

  return (
    <div
      className={
        isModal
          ? "relative w-full max-w-[980px] my-auto bg-[#FAF7F0] rounded-[22px] shadow-[0_30px_90px_rgba(0,0,0,0.45)] border border-[#C7A86A]/35 overflow-hidden flex flex-col md:flex-row max-h-[94vh]"
          : isFormOnly
            ? "relative w-full bg-[#FAF8F5] rounded-2xl border border-[#C7A86A]/35 shadow-lg overflow-hidden text-[#0F2744]"
            : "relative w-full max-w-[1060px] mx-auto bg-[#FAF7F0] rounded-[22px] shadow-[0_28px_80px_rgba(0,0,0,0.35)] border border-[#C7A86A]/40 overflow-hidden flex flex-col md:flex-row"
      }
      onClick={isModal ? (e) => e.stopPropagation() : undefined}
    >
      {/* Close Button (Modal Only — Top-Right Circular Navy Button) */}
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 h-8 w-8 rounded-full bg-[#0F2744] text-[#FAF8F5] grid place-items-center hover:bg-[#C7A86A] hover:text-[#0F2744] transition-colors duration-200 shadow-sm cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Scrollable wrapper on mobile modal; split panels on md+ */}
      <div
        className={
          isModal
            ? "flex flex-col md:flex-row w-full overflow-y-auto md:overflow-hidden"
            : isFormOnly
              ? "w-full"
              : "flex flex-col md:flex-row w-full"
        }
      >
        {/* ============================================================== */}
        {/* LEFT BRANDING PANEL (~35% width on desktop, omitted in form-only) */}
        {/* ============================================================== */}
        {!isFormOnly && (
          <aside
            className={`relative w-full md:w-[35%] shrink-0 bg-[#F6EFE2] border-b md:border-b-0 md:border-r border-[#C7A86A]/25 flex flex-col justify-between overflow-hidden ${
              isModal ? "md:overflow-y-auto overscroll-contain" : ""
            }`}
          >
          <div className="relative z-10 flex flex-col items-center text-center pt-5 pb-4 md:pt-7 md:pb-6">
            {/* Brand Logo & Wordmark */}
            <div className="px-5 flex flex-col items-center">
              <img
                src="/assets/logo.png"
                alt="CASA DI BIZ — Luxury Packaging"
                className="h-11 sm:h-12 w-auto object-contain mb-1"
              />
              <span className="font-display font-serif text-[18px] sm:text-[20px] tracking-[0.14em] text-[#0F2744] uppercase leading-tight">
                CASA DI BIZ
              </span>
              <span className="text-[10.5px] font-sans text-[#0F2744]/75 tracking-[0.04em] mt-0.5">
                Luxury Packaging &bull; Dubai UAE
              </span>
            </div>

            {/* Main Serif Heading */}
            <h2
              id={headingId}
              className="font-display font-serif text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.06] text-[#0F2744] font-normal mt-3.5 md:mt-5 px-4"
            >
              Request a
              <br className="hidden md:inline" /> Quote
            </h2>

            {/* Gold Italic Tagline */}
            <p className="font-serif italic text-[13.5px] md:text-[15px] leading-snug text-[#A68038] mt-1.5 md:mt-2 px-5 max-w-[280px]">
              Let&apos;s create the perfect packaging for your brand.
            </p>

            {/* Product Photography (Full-width in left panel) */}
            <div className="w-full mt-3.5 md:mt-4 px-4 md:px-0">
              <div className="relative w-full h-36 sm:h-40 md:h-48 overflow-hidden rounded-xl md:rounded-none border border-[#C7A86A]/25 md:border-x-0">
                <img
                  src="/assets/allimages.jpeg"
                  alt="CASA DI BIZ bespoke luxury packaging boxes, bags, pouches and ribbons"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Why Choose Casa Di Biz? */}
            <div className="w-full px-5 md:px-6 mt-4 md:mt-5 text-left">
              <h3 className="font-display font-serif text-[15px] md:text-[17px] text-[#0F2744] font-normal text-center mb-2.5 md:mb-3">
                Why Choose Casa Di Biz?
              </h3>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-3 gap-y-2 md:gap-y-2.5 max-w-[340px] md:max-w-[235px] mx-auto">
                {WHY_CHOOSE_ITEMS.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 text-[11.5px] md:text-[13px] font-sans font-medium text-[#0F2744]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#C7A86A]/15 flex items-center justify-center shrink-0 text-[#B48A3E]">
                      <Icon className="w-3.5 h-3.5 stroke-[1.9]" />
                    </span>
                    <span className="leading-snug">{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dubai Address & Compact Google Maps Embed (Contact Us Embedded Panel) */}
            {showLocationMap && (
              <div className="w-full px-5 md:px-6 mt-5 pt-4 border-t border-[#C7A86A]/25 text-left">
                <div className="flex items-start gap-2 text-[#0F2744]">
                  <MapPin className="w-3.5 h-3.5 text-[#B48A3E] shrink-0 mt-0.5" strokeWidth={1.9} />
                  <span className="text-[11.5px] md:text-xs font-medium leading-snug">
                    {COMPANY.address}
                  </span>
                </div>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10.5px] tracking-[0.12em] uppercase font-semibold text-[#A68038] hover:text-[#0F2744] transition-colors mt-1.5 pl-5"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="w-3 h-3" />
                </a>

                <div className="mt-2.5 overflow-hidden rounded-xl border border-[#C7A86A]/35 shadow-2xs bg-[#07162C]">
                  <iframe
                    title="CASA DI BIZ location map"
                    src={mapSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-36 sm:h-40 border-0 block"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Closing Gold Italic Script (Desktop/Tablet) */}
            <p
              className={`hidden md:block font-serif italic text-[14.5px] leading-snug text-[#A68038] text-center mt-5 px-6 ${
                isModal ? "mb-8" : "mb-4"
              }`}
            >
              Every Package Begins
              <br />
              With A Beautiful Story
            </p>
          </div>

          {/* Bottom Decorative Deep Navy & Champagne Gold Sweeping Curve (Modal Only) */}
          {isModal && (
            <div
              className="hidden md:block relative w-full h-14 shrink-0 pointer-events-none select-none mt-auto"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 360 72"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full block"
              >
                <defs>
                  <linearGradient id={waveGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EAD29E" />
                    <stop offset="55%" stopColor="#C7A86A" />
                    <stop offset="100%" stopColor="#9C7A38" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 12 C 95 44, 210 62, 345 72 L 0 72 Z"
                  fill="#0F2744"
                />
                <path
                  d="M 0 6 C 95 40, 205 60, 345 71"
                  stroke={`url(#${waveGradientId})`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 0 28 C 85 52, 175 65, 290 72"
                  stroke="#C7A86A"
                  strokeOpacity="0.6"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </aside>
        )}

        {/* ============================================================== */}
        {/* RIGHT ENQUIRY FORM PANEL (~65% width on desktop)               */}
        {/* ============================================================== */}
        <div
          className={
            isFormOnly
              ? "w-full bg-[#FAF8F5] p-5 sm:p-7 lg:p-8"
              : isModal
                ? "flex-1 bg-[#FAF8F5] px-4 sm:px-6 lg:px-7 py-5 md:pt-11 md:pb-6 md:overflow-y-auto overscroll-contain"
                : "flex-1 bg-[#FAF8F5] px-4 sm:px-6 lg:px-7 py-6 sm:py-7 lg:py-8"
          }
        >
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              {/* Optional Product Context Banner when launched from a PDP */}
              {product && (product.productName || product.variantOrSize || product.material) && (
                <div className="bg-[#F6EFE2] border border-[#C7A86A]/40 rounded-xl p-3 text-xs">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-[10px] tracking-[0.2em] font-bold text-[#A68038] uppercase">
                      Selected Product
                    </span>
                    {product.category && (
                      <span className="text-[10px] tracking-[0.08em] font-medium text-[#0F2744]/70 uppercase">
                        {product.category}
                      </span>
                    )}
                  </div>
                  {product.productName && (
                    <p className="font-display font-serif text-base text-[#0F2744] font-medium leading-snug">
                      {product.productName}
                    </p>
                  )}
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-[#0F2744]/85">
                    {product.variantOrSize && (
                      <span>
                        <strong className="text-[#0F2744]">Size / Spec:</strong> {product.variantOrSize}
                      </span>
                    )}
                    {product.color && (
                      <span>
                        <strong className="text-[#0F2744]">Colour:</strong> {product.color}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Row 1: Your Name * | Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field label="Your Name" required error={errors.name}>
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Enter your name"
                  />
                </Field>

                <Field label="Company Name">
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={120}
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    placeholder="Enter company name"
                  />
                </Field>
              </div>

              {/* Row 2: Phone / WhatsApp Number * | Email Address * */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <span className={labelCls}>
                    Phone / WhatsApp Number <span className="text-[#B48A3E]">*</span>
                  </span>
                  <PhoneInputField
                    variant="outline"
                    value={form.phone}
                    onChange={(val) => set("phone", val)}
                    placeholder="50 123 4567"
                    required
                    error={errors.phone}
                    className="[&>div]:h-[42px] [&>div]:border-[#C7A86A]/35"
                  />
                </div>

                <Field label="Email Address" required error={errors.email}>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-[#0F2744]/65 absolute left-3.5 pointer-events-none" />
                    <input
                      type="email"
                      className={`${inputCls} pl-10`}
                      maxLength={140}
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>
                </Field>
              </div>

              {/* Row 3: Product Interested In * (Full Width) */}
              <Field label="Product Interested In" required error={errors.productInterestedIn}>
                <select
                  className={`${inputCls} cursor-pointer ${
                    !form.productInterestedIn ? "text-[#0F2744]/55" : ""
                  }`}
                  value={form.productInterestedIn}
                  onChange={(e) => set("productInterestedIn", e.target.value)}
                >
                  <option value="">Select Product</option>
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </Field>

              {/* Row 4: Estimated Quantity * | Size / Dimensions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field label="Estimated Quantity" required error={errors.estimatedQuantity}>
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={60}
                    value={form.estimatedQuantity}
                    onChange={(e) => set("estimatedQuantity", e.target.value)}
                    placeholder="e.g. 500 pieces"
                  />
                </Field>

                <Field label="Size / Dimensions">
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={120}
                    value={form.sizeDimensions}
                    onChange={(e) => set("sizeDimensions", e.target.value)}
                    placeholder="e.g. 20 x 15 x 8 cm"
                  />
                </Field>
              </div>

              {/* Row 5: Preferred Material | Branding / Printing Required */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                <Field label="Preferred Material">
                  <select
                    className={`${inputCls} cursor-pointer ${
                      !form.preferredMaterial ? "text-[#0F2744]/55" : ""
                    }`}
                    value={form.preferredMaterial}
                    onChange={(e) => set("preferredMaterial", e.target.value)}
                  >
                    <option value="">Select Material</option>
                    {materialsList.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                </Field>

                <div>
                  <span className={labelCls}>Branding / Printing Required</span>
                  <div className="flex flex-wrap items-center gap-4 min-h-[40px] pt-1">
                    {BRANDING_OPTIONS.map((opt) => {
                      const active = form.brandingRequired === opt;
                      return (
                        <label
                          key={opt}
                          className="inline-flex items-center gap-2 text-xs sm:text-[13px] text-[#0F2744] cursor-pointer select-none"
                        >
                          <input
                            type="radio"
                            name={`brandingRequired-${uid}`}
                            value={opt}
                            checked={active}
                            onChange={() => set("brandingRequired", opt)}
                            className="sr-only"
                          />
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                              active
                                ? "border-[#0F2744] bg-[#0F2744]"
                                : "border-[#C7A86A]/70 bg-white hover:border-[#0F2744]"
                            }`}
                          >
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-[#C7A86A]" />}
                          </span>
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Row 6: Preferred Colours (Interactive Swatches + Custom Color Picker) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="block text-xs font-medium text-[#0F2744]">
                    Preferred Colours
                  </span>
                  <span className="text-[11px] text-[#0F2744]/60">
                    {selectedColors.length > 0
                      ? `${selectedColors.length} selected`
                      : "Select multiple or custom"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 px-3 py-2 rounded-[10px] bg-white border border-[#C7A86A]/35">
                  {PRESET_COLORS.map((color) => {
                    const isSelected = selectedColors.includes(color.name);
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => toggleColor(color.name)}
                        title={color.name}
                        aria-label={color.name}
                        className={`group relative w-7 h-7 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center shrink-0 ${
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
                            className={`w-3.5 h-3.5 stroke-[2.5] ${
                              color.darkCheck ? "text-[#0F2744]" : "text-white"
                            }`}
                          />
                        )}
                        <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[9.5px] font-medium bg-[#0F2744] text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 shadow-xs">
                          {color.name}
                        </span>
                      </button>
                    );
                  })}

                  {/* 4th: Custom Colour Wheel Picker */}
                  <div className="relative group flex items-center justify-center">
                    <button
                      type="button"
                      title="Pick custom colour"
                      aria-label="Pick custom colour"
                      className="w-7 h-7 rounded-full border border-dashed border-[#C7A86A] flex items-center justify-center cursor-pointer hover:border-[#0F2744] transition-all hover:scale-105"
                      style={{
                        background:
                          "conic-gradient(from 180deg at 50% 50%, #FF0000 0deg, #FFFF00 60deg, #00FF00 120deg, #00FFFF 180deg, #0000FF 240deg, #FF00FF 300deg, #FF0000 360deg)",
                      }}
                    >
                      <span className="w-5 h-5 rounded-full bg-white/90 flex items-center justify-center">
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

                  {/* Selected Colour Chips Inline */}
                  {selectedColors.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pl-1">
                      {selectedColors.map((col) => (
                        <span
                          key={col}
                          className="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FAF8F5] border border-[#C7A86A]/45 text-[#0F2744]"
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
              </div>

              {/* Row 7: Upload Logo / Artwork / Reference Image (Optional) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="block text-xs font-medium text-[#0F2744]">
                    Upload Logo / Artwork / Reference Image
                  </span>
                  {uploadedFiles.length > 0 && (
                    <span className="text-[11px] text-[#0F2744]/65">
                      {uploadedFiles.length} file{uploadedFiles.length > 1 ? "s" : ""} attached
                    </span>
                  )}
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleFileDrop}
                  className={`relative border border-dashed rounded-[10px] py-3.5 px-4 text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-1 group ${
                    isDragging
                      ? "border-[#0F2744] bg-[#0F2744]/5"
                      : "border-[#C7A86A]/60 hover:border-[#C7A86A] bg-white/85 hover:bg-white"
                  }`}
                >
                  <input
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.pdf,.svg,.ai,.eps,image/png,image/jpeg,image/svg+xml,application/pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  />
                  <UploadCloud className="w-6 h-6 text-[#0F2744] group-hover:text-[#B48A3E] transition-colors duration-200" />
                  <p className="text-xs font-medium text-[#0F2744]">
                    Drag &amp; drop files here or click to upload
                  </p>
                  <p className="text-[10.5px] text-[#0F2744]/55">
                    PDF, AI, EPS, PNG, JPG, SVG
                  </p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between gap-2 px-3 py-1.5 bg-white border border-[#C7A86A]/35 rounded-lg text-xs text-[#0F2744]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-3.5 h-3.5 text-[#B48A3E] shrink-0" />
                          <span className="font-medium truncate text-[11px]">{file.name}</span>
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

              {/* Row 8: Delivery Location * | When do you need it? * */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                <Field label="Delivery Location" required error={errors.deliveryLocation}>
                  <select
                    className={`${inputCls} cursor-pointer ${
                      !form.deliveryLocation ? "text-[#0F2744]/55" : ""
                    }`}
                    value={form.deliveryLocation}
                    onChange={(e) => set("deliveryLocation", e.target.value)}
                  >
                    <option value="">Select Location</option>
                    {DELIVERY_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </Field>

                <div>
                  <span className={labelCls}>
                    When do you need it? <span className="text-[#B48A3E]">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 pt-1">
                    {TIMELINE_OPTIONS.map((option) => {
                      const active = form.timeline === option;
                      return (
                        <label
                          key={option}
                          className="inline-flex items-center gap-2 text-xs sm:text-[13px] text-[#0F2744] cursor-pointer select-none"
                        >
                          <input
                            type="radio"
                            name={`timeline-${uid}`}
                            value={option}
                            checked={active}
                            onChange={() => set("timeline", option)}
                            className="sr-only"
                          />
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition ${
                              active
                                ? "border-[#0F2744] bg-[#0F2744]"
                                : errors.timeline
                                  ? "border-red-400 bg-white"
                                  : "border-[#C7A86A]/70 bg-white hover:border-[#0F2744]"
                            }`}
                          >
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-[#C7A86A]" />}
                          </span>
                          <span className="leading-tight">{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.timeline && (
                    <span className="mt-1 block text-xs text-red-600 font-medium">
                      {errors.timeline}
                    </span>
                  )}
                </div>
              </div>

              {/* Row 9: Estimated Budget | Best Time to Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field label="Estimated Budget">
                  <select
                    className={`${inputCls} cursor-pointer ${
                      !form.estimatedBudget ? "text-[#0F2744]/55" : ""
                    }`}
                    value={form.estimatedBudget}
                    onChange={(e) => set("estimatedBudget", e.target.value)}
                  >
                    <option value="">Select Budget Range</option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Best Time to Contact">
                  <select
                    className={`${inputCls} cursor-pointer ${
                      !form.bestTimeToContact ? "text-[#0F2744]/55" : ""
                    }`}
                    value={form.bestTimeToContact}
                    onChange={(e) => set("bestTimeToContact", e.target.value)}
                  >
                    <option value="">Select Time</option>
                    {CONTACT_TIMES.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* Row 10: Preferred Contact Method * */}
              <div>
                <span className={labelCls}>
                  Preferred Contact Method <span className="text-[#B48A3E]">*</span>
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {CONTACT_METHODS.map((method) => {
                    const active = form.preferredContactMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => set("preferredContactMethod", method)}
                        aria-pressed={active}
                        className={`h-10 rounded-[10px] border text-xs sm:text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          active
                            ? "border-[#C7A86A] bg-[#F6EFE2] text-[#0F2744] ring-1 ring-[#C7A86A]/45 shadow-2xs"
                            : "border-[#C7A86A]/35 bg-white text-[#0F2744]/85 hover:border-[#C7A86A]/70 hover:bg-[#FAF6EE]"
                        }`}
                      >
                        {method === "WhatsApp" && (
                          <span className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                            <SiWhatsapp className="w-3 h-3" />
                          </span>
                        )}
                        {method === "Call" && (
                          <Phone className="w-3.5 h-3.5 text-[#0F2744] shrink-0" />
                        )}
                        {method === "Email" && (
                          <Mail className="w-3.5 h-3.5 text-[#0F2744] shrink-0" />
                        )}
                        <span>{method}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.preferredContactMethod && (
                  <span className="mt-1 block text-xs text-red-600 font-medium">
                    {errors.preferredContactMethod}
                  </span>
                )}
              </div>

              {/* Row 11: Additional Information */}
              <Field label="Additional Information">
                <textarea
                  rows={3}
                  className={`${inputCls} h-auto py-2.5 resize-none`}
                  maxLength={1000}
                  value={form.additionalInfo}
                  onChange={(e) => set("additionalInfo", e.target.value)}
                  placeholder="Tell us more about your packaging requirements..."
                />
              </Field>

              {/* Submission Feedback Banner */}
              {submittedRef && (
                <div className="p-3.5 rounded-xl bg-[#0F2744] text-[#FAF8F5] border border-[#C7A86A] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#C7A86A] shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <p className="font-semibold text-[#C7A86A]">
                        Quote Request [{submittedRef}] Saved!
                      </p>
                      <p className="text-[#FAF8F5]/85">
                        Your details and uploaded files have been stored. Continue via WhatsApp or Email anytime.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 pl-6 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => openWhatsAppWithEnquiry(submittedRef)}
                      className="px-3 py-1.5 rounded-lg bg-[#C7A86A] text-[#0F2744] text-[11px] font-semibold hover:bg-[#FAF8F5] transition cursor-pointer"
                    >
                      Open WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => openEmailWithEnquiry(submittedRef)}
                      className="px-3 py-1.5 rounded-lg border border-[#C7A86A]/60 text-[#FAF8F5] text-[11px] font-medium hover:bg-[#C7A86A]/15 transition cursor-pointer"
                    >
                      Send Email
                    </button>
                  </div>
                </div>
              )}

              {/* Submit Button + Security Reassurance */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 sm:h-12 rounded-[10px] bg-gradient-to-r from-[#C8A15A] via-[#E1C589] to-[#C7A86A] hover:from-[#D2AC65] hover:via-[#EAD098] hover:to-[#CFAF6F] text-[#0F2744] border border-[#B8934A]/60 shadow-[0_6px_20px_-6px_rgba(180,138,62,0.45)] inline-flex items-center justify-center gap-2 font-serif font-semibold text-[15px] tracking-wide transition-all duration-200 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSubmitting ? "Preparing Request..." : "Submit Quote Request \u2192"}
                  </span>
                </button>

                <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#0F2744]/65 font-sans">
                  <Lock className="w-3 h-3 text-[#0F2744]/75 shrink-0" />
                  <span>Your information is safe and secure with us.</span>
                </p>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
}

export function EnquiryModal({ onClose, product, initialCategory }: EnquiryModalProps) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Lock background scroll while modal is mounted
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0F2744]/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5 lg:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <RequestQuotePanel
        variant="modal"
        onClose={onClose}
        product={product}
        initialCategory={initialCategory}
      />
    </div>
  );
}

const labelCls = "block text-xs font-medium text-[#0F2744] mb-1";

const inputCls =
  "w-full h-[42px] rounded-[10px] border border-[#C7A86A]/35 bg-white px-3.5 py-2 text-xs sm:text-[13px] text-[#0F2744] placeholder:text-[#0F2744]/40 outline-none focus:border-[#C7A86A] focus:ring-1 focus:ring-[#C7A86A]/40 transition shadow-2xs";

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelCls}>
        {label}
        {required && <span className="text-[#B48A3E]"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600 font-medium">{error}</span>}
    </label>
  );
}

export default EnquiryModal;
