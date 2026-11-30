"use client";

import { useEffect, useState } from "react";
import {
  MessageCircle,
  Mail,
  X,
  UploadCloud,
  Check,
  FileText,
  Plus,
  Globe,
  CheckCircle,
} from "lucide-react";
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

const CONTACT_TIMES = [
  "Anytime",
  "Morning",
  "Afternoon",
  "Evening",
];

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 1 month",
  "Within 2 months",
  "Flexible / No specific deadline",
];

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

export type EnquiryFormState = {
  name: string;
  company: string;
  website: string;
  productInterestedIn: string;
  preferredMaterial: string;
  estimatedQuantity: string;
  timeline: string;
  bestTimeToContact: string;
  phone: string;
  length: string;
  width: string;
  height: string;
  unit: "cm" | "mm" | "inches";
  sizeNotes: string;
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

export function EnquiryModal({ onClose, product, initialCategory }: EnquiryModalProps) {
  const [form, setForm] = useState<EnquiryFormState>(() => {
    const matchedCategory = normalizeCategory(product?.category || initialCategory);
    return {
      name: "",
      company: "",
      website: "",
      productInterestedIn: matchedCategory || "",
      preferredMaterial: product?.material || "",
      estimatedQuantity: "",
      timeline: "",
      bestTimeToContact: "Anytime",
      phone: "",
      length: "",
      width: "",
      height: "",
      unit: "cm",
      sizeNotes: "",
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

  const set = (k: keyof EnquiryFormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[k];
        return next;
      });
    }
  };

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
      file,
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
      file,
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

  function validate() {
    const e: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!form.name.trim()) {
      e.name = "Please enter your name.";
    } else if (form.name.trim().length > 100) {
      e.name = "Name must be under 100 characters.";
    }

    if (!form.productInterestedIn) {
      e.productInterestedIn = "Please select a product category.";
    }

    if (!form.estimatedQuantity.trim()) {
      e.estimatedQuantity = "Please provide an estimated quantity.";
    }

    if (!form.timeline) {
      e.timeline = "Please select your required timeline.";
    }

    if (!form.phone.trim()) {
      e.phone = "Please enter your Phone or WhatsApp number.";
    } else if (!/^[+()\-\s\d]{7,20}$/.test(form.phone.trim())) {
      e.phone = "Enter a valid phone number (e.g. +971 50 123 4567).";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const buildMessage = (refId?: string) => {
    // Format dimensions
    let dimensionsText = "";
    if (form.length || form.width || form.height) {
      const parts = `${form.length || "?"} × ${form.width || "?"} × ${form.height || "?"} ${form.unit}`;
      dimensionsText = form.sizeNotes ? `${parts} (${form.sizeNotes})` : parts;
    } else if (form.sizeNotes) {
      dimensionsText = form.sizeNotes;
    }

    // Format colours
    const coloursText = selectedColors.length > 0 ? selectedColors.join(", ") : "";

    // Format files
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

    if (product?.variantOrSize) {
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
      ["Company / Brand", form.company],
      ["Website URL", form.website],
      ["Phone / WhatsApp Number", formatFullInternationalPhone(form.phone, "AE")],
      ["Estimated Quantity", form.estimatedQuantity],
      ["Required Timeline", form.timeline],
      ["Best Time to Contact", form.bestTimeToContact],
      ["Preferred Colour(s)", coloursText],
      ["Estimated Dimensions", dimensionsText],
      ["Uploaded References", filesText],
      ["Additional Information", form.additionalInfo]
    );

    const body = rows
      .filter(([, v]) => v && v.trim())
      .map(([k, v]) => `• ${k}: ${v.trim()}`)
      .join("\n");

    return `New Packaging Enquiry — CASA DI BIZ\n\n${body}`;
  };

  const persistAndSubmit = async (channel: "whatsapp" | "email") => {
    if (!validate()) return;
    setIsSubmitting(true);

    let refId = "";
    try {
      const rawFiles = uploadedFiles
        .map((f) => f.file)
        .filter((f): f is File => f !== undefined);

      const record = await saveEnquiryToStorage({
        name: form.name.trim(),
        company: form.company.trim(),
        phone: formatFullInternationalPhone(form.phone, "AE"),
        website: form.website.trim(),
        productCategory: form.productInterestedIn,
        preferredMaterial: form.preferredMaterial.trim(),
        estimatedQuantity: form.estimatedQuantity.trim(),
        requiredTimeline: form.timeline,
        bestTimeToContact: form.bestTimeToContact,
        dimensions: {
          length: form.length.trim(),
          width: form.width.trim(),
          height: form.height.trim(),
          unit: form.unit,
          notes: form.sizeNotes.trim(),
        },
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
        submissionChannel: channel,
      });

      refId = record.referenceId;
      setSubmittedRef(record.referenceId);
    } catch (err) {
      console.warn("Storage warning:", err);
    } finally {
      setIsSubmitting(false);
    }

    const message = buildMessage(refId);

    if (channel === "whatsapp") {
      const whatsappNum = COMPANY.whatsapp.replace(/\D/g, "");
      window.open(
        `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      const subjectPrefix = product?.productName ? `${product.productName} — ` : "";
      const subject = `Packaging Enquiry: ${subjectPrefix}${form.company.trim() || form.name.trim()}${
        refId ? ` [${refId}]` : ""
      }`;
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(message)}`;
    }
  };

  const categoriesList =
    product?.category && !ENQUIRY_PRODUCT_CATEGORIES.includes(product.category)
      ? [product.category, ...ENQUIRY_PRODUCT_CATEGORIES]
      : ENQUIRY_PRODUCT_CATEGORIES;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0F2744]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="relative w-full max-w-3xl my-auto bg-[#FAF8F5] rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.45)] border border-[#C7A86A]/30 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div className="relative bg-[#0F2744] px-5 sm:px-8 py-5 sm:py-6 border-b border-[#C7A86A]/20 shrink-0">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C7A86A] uppercase block mb-1">
            CASA DI BIZ — BESPOKE PACKAGING
          </span>
          <h3
            id="enquiry-modal-title"
            className="font-display font-serif text-2xl sm:text-3xl text-[#FAF8F5] font-normal leading-tight"
          >
            Let&apos;s Talk Packaging
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#FAF8F5]/80 font-light leading-relaxed max-w-lg">
            Tell us about your requirements. Our specialists will review your project and prepare a tailored quotation.
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/10 text-[#FAF8F5] grid place-items-center hover:bg-[#C7A86A] hover:text-[#0F2744] transition-colors duration-200 cursor-pointer"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        {/* MODAL BODY (Scrollable) */}
        <div className="px-5 sm:px-8 py-5 sm:py-6 overflow-y-auto overscroll-contain">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              persistAndSubmit("whatsapp");
            }}
            noValidate
            className="space-y-6"
          >
            {/* Optional Product Context Summary if launched from a PDP */}
            {product && (product.productName || product.variantOrSize || product.material) && (
              <div className="bg-[#F6F0E8] border border-[#C7A86A]/40 rounded-xl p-3.5 sm:p-4 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] tracking-[0.22em] font-bold text-[#C7A86A] uppercase">
                    Selected Product
                  </span>
                  {product.category && (
                    <span className="text-[10px] tracking-[0.1em] font-medium text-[#0F2744]/70 uppercase">
                      {product.category}
                    </span>
                  )}
                </div>
                {product.productName && (
                  <p className="font-display font-serif text-base sm:text-lg text-[#0F2744] font-medium leading-snug">
                    {product.productName}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#0F2744]/85">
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
                  {product.specifications &&
                    Object.entries(product.specifications).map(([key, val]) =>
                      val ? (
                        <span key={key}>
                          <strong className="text-[#0F2744]">{key}:</strong> {val}
                        </span>
                      ) : null
                    )}
                </div>
              </div>
            )}

            {/* 1. CONTACT & BRAND DETAILS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#0F2744]/15">
                <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                  1. Contact & Brand Details
                </span>
                <span className="text-[10px] text-[#0F2744]/60 tracking-wider">
                  * Required fields
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1.1 Your Name — required */}
                <Field label="Your Name" required error={errors.name}>
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Full name"
                  />
                </Field>

                {/* 1.2 Company Name — optional */}
                <Field label="Company / Brand (Optional)">
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={120}
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    placeholder="Brand or company name"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1.3 Phone / WhatsApp Number — required */}
                <div>
                  <span className="block text-[10px] tracking-[0.24em] font-semibold text-[#0F2744]/75 mb-1.5 uppercase">
                    Phone / WhatsApp Number <span className="text-[#C7A86A] font-bold">*</span>
                  </span>
                  <PhoneInputField
                    variant="outline"
                    value={form.phone}
                    onChange={(val) => set("phone", val)}
                    placeholder="50 000 0000"
                    required
                    error={errors.phone}
                  />
                </div>

                {/* 1.4 Website URL — optional */}
                <Field label="Website URL (Optional)">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      className={`${inputCls} pr-8`}
                      value={form.website}
                      onChange={(e) => set("website", e.target.value)}
                      placeholder="https://www.yourbrand.com"
                    />
                    <Globe className="w-4 h-4 text-[#0F2744]/35 absolute right-3 pointer-events-none" />
                  </div>
                </Field>
              </div>

              {/* 1.5 Best Time to Contact You */}
              <Field label="Best Time to Contact You">
                <select
                  className={`${inputCls} cursor-pointer`}
                  value={form.bestTimeToContact}
                  onChange={(e) => set("bestTimeToContact", e.target.value)}
                >
                  {CONTACT_TIMES.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {/* 2. PRODUCT & SPECIFICATIONS */}
            <div className="space-y-4 pt-1">
              <div className="pb-1.5 border-b border-[#0F2744]/15">
                <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                  2. Product & Specifications
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 2.1 Product Interested In — required dropdown */}
                <Field label="Product Category" required error={errors.productInterestedIn}>
                  <select
                    className={`${inputCls} cursor-pointer`}
                    value={form.productInterestedIn}
                    onChange={(e) => set("productInterestedIn", e.target.value)}
                  >
                    <option value="">Select a product category *</option>
                    {categoriesList.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* 2.2 Preferred Material — optional */}
                <Field label="Preferred Material (Optional)">
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={120}
                    value={form.preferredMaterial}
                    onChange={(e) => set("preferredMaterial", e.target.value)}
                    placeholder="e.g. Rigid board, velvet, kraft, micro fiber"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 2.3 Estimated Quantity — required */}
                <Field label="Estimated Quantity" required error={errors.estimatedQuantity}>
                  <input
                    type="text"
                    className={inputCls}
                    maxLength={60}
                    value={form.estimatedQuantity}
                    onChange={(e) => set("estimatedQuantity", e.target.value)}
                    placeholder="e.g. 1,000+ units (MOQ above 1,000)"
                  />
                </Field>

                {/* 2.4 Required Timeline — mandatory */}
                <Field label="Required Timeline" required error={errors.timeline}>
                  <select
                    className={`${inputCls} cursor-pointer ${
                      errors.timeline ? "border-red-500 ring-1 ring-red-400" : ""
                    }`}
                    value={form.timeline}
                    onChange={(e) => set("timeline", e.target.value)}
                  >
                    <option value="">Select required timeline *</option>
                    {TIMELINE_OPTIONS.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </div>

            {/* 3. CUSTOMIZATION & SIZING */}
            <div className="space-y-4 pt-1">
              <div className="pb-1.5 border-b border-[#0F2744]/15">
                <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                  3. Customization Details
                </span>
              </div>

              {/* 3.1 Preferred Colours (Optional) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="block text-[10px] tracking-[0.24em] font-semibold text-[#0F2744]/75 uppercase">
                    Preferred Colour(s) (Optional)
                  </span>
                  <span className="text-[10px] text-[#0F2744]/60">
                    {selectedColors.length > 0
                      ? `${selectedColors.length} selected`
                      : "Select one or more"}
                  </span>
                </div>

                {/* Swatches Grid */}
                <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-white border border-[#C7A86A]/30">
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

                  {/* Custom Colour Picker Button */}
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

                {/* Selected Colour Chips */}
                {selectedColors.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    {selectedColors.map((col) => (
                      <span
                        key={col}
                        className="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-[#C7A86A]/40 text-[#0F2744] shadow-2xs"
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

              {/* 3.2 Dimensions (Optional) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="block text-[10px] tracking-[0.24em] font-semibold text-[#0F2744]/75 uppercase">
                    Estimated Dimensions / Size (Optional)
                  </span>
                  <span className="text-[10px] text-[#0F2744]/60">L × W × H</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-white border border-[#C7A86A]/30">
                  <label className="block">
                    <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                      Length
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. 15"
                      value={form.length}
                      onChange={(e) => set("length", e.target.value)}
                      className={inputCls}
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                      Width
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. 10"
                      value={form.width}
                      onChange={(e) => set("width", e.target.value)}
                      className={inputCls}
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                      Height
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. 5"
                      value={form.height}
                      onChange={(e) => set("height", e.target.value)}
                      className={inputCls}
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[9px] tracking-[0.15em] font-semibold text-[#0F2744]/70 mb-1 uppercase">
                      Unit
                    </span>
                    <select
                      value={form.unit}
                      onChange={(e) => set("unit", e.target.value as "cm" | "mm" | "inches")}
                      className={`${inputCls} cursor-pointer`}
                    >
                      <option value="cm">cm</option>
                      <option value="mm">mm</option>
                      <option value="inches">inches</option>
                    </select>
                  </label>
                </div>

                <div className="mt-2">
                  <input
                    type="text"
                    placeholder="Additional size notes (e.g. insert depth, bottle diameter, or not sure of exact dimensions)"
                    value={form.sizeNotes}
                    onChange={(e) => set("sizeNotes", e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>

              {/* 3.3 Logo / Reference Upload (Optional) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="block text-[10px] tracking-[0.24em] font-semibold text-[#0F2744]/75 uppercase">
                    Upload Logo or Reference (Optional)
                  </span>
                  {uploadedFiles.length > 0 && (
                    <span className="text-[10px] text-[#0F2744]/60">
                      {uploadedFiles.length} file{uploadedFiles.length > 1 ? "s" : ""} added
                    </span>
                  )}
                </div>

                {/* Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleFileDrop}
                  className={`relative border-2 border-dashed rounded-xl p-4 text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-1.5 group ${
                    isDragging
                      ? "border-[#0F2744] bg-[#0F2744]/5 scale-[0.99]"
                      : "border-[#C7A86A]/50 hover:border-[#C7A86A] bg-white hover:bg-white"
                  }`}
                >
                  <input
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.pdf,.svg,.ai,.eps,image/png,image/jpeg,image/svg+xml,application/pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  />
                  <UploadCloud className="w-6 h-6 text-[#C7A86A] group-hover:scale-110 transition-transform duration-200" />
                  <p className="text-xs font-semibold text-[#0F2744]">
                    Click to upload or drag & drop files
                  </p>
                  <p className="text-[10px] text-[#0F2744]/60 max-w-sm">
                    Brand logos, references, sketches (PNG, JPG, PDF, SVG, AI, EPS up to 25MB)
                  </p>
                </div>

                {/* Uploaded File List */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between gap-2 px-3 py-1.5 bg-white border border-[#C7A86A]/30 rounded-lg text-xs text-[#0F2744]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-3.5 h-3.5 text-[#C7A86A] shrink-0" />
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
            </div>

            {/* 4. ADDITIONAL INFORMATION */}
            <div className="space-y-4 pt-1">
              <div className="pb-1.5 border-b border-[#0F2744]/15">
                <span className="text-[10px] tracking-[0.22em] font-bold text-[#0F2744] uppercase">
                  4. Additional Information
                </span>
              </div>

              <Field label="Special Requirements or Notes (Optional)">
                <textarea
                  rows={3}
                  className={`${inputCls} resize-none`}
                  maxLength={1000}
                  value={form.additionalInfo}
                  onChange={(e) => set("additionalInfo", e.target.value)}
                  placeholder="Tell us about your size requirements, branding, design ideas, or timelines..."
                />
              </Field>
            </div>

            {/* SUBMISSION FEEDBACK BANNER */}
            {submittedRef && (
              <div className="p-3.5 rounded-xl bg-[#0F2744] text-[#FAF8F5] border border-[#C7A86A] flex items-start gap-2.5 animate-fade-up">
                <CheckCircle className="w-4 h-4 text-[#C7A86A] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-semibold text-[#C7A86A]">
                    Enquiry [{submittedRef}] Prepared & Saved!
                  </p>
                  <p className="text-[#FAF8F5]/85">
                    Your enquiry and attached files have been securely stored. You can continue sending via WhatsApp or Email below.
                  </p>
                </div>
              </div>
            )}

            {/* ACTION BUTTONS */}
            <div className="pt-2 border-t border-[#C7A86A]/20 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => persistAndSubmit("whatsapp")}
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs tracking-[0.16em] font-semibold uppercase bg-[#C7A86A] text-[#0F2744] hover:bg-[#FAF8F5] hover:text-[#0F2744] border border-[#C7A86A] transition-all duration-300 shadow-xs cursor-pointer active:scale-95 disabled:opacity-60"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isSubmitting ? "PREPARING..." : "SEND VIA WHATSAPP"}</span>
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => persistAndSubmit("email")}
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs tracking-[0.16em] font-semibold uppercase border border-[#0F2744]/30 text-[#0F2744] hover:border-[#0F2744] hover:bg-[#0F2744] hover:text-[#FAF8F5] transition-all duration-300 cursor-pointer active:scale-95 disabled:opacity-60"
              >
                <Mail className="h-4 w-4" />
                <span>{isSubmitting ? "PREPARING..." : "SEND VIA EMAIL"}</span>
              </button>
            </div>

            <p className="text-center text-[11px] text-[#0F2744]/65 font-light">
              Our packaging specialists review every enquiry and reply within 1 business day.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-[10px] border border-[#C7A86A]/30 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0F2744] placeholder:text-[#0F2744]/40 outline-none focus:border-[#C7A86A] focus:ring-1 focus:ring-[#C7A86A]/40 transition shadow-2xs";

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
      <span className="block text-[10px] tracking-[0.24em] font-semibold text-[#0F2744]/75 mb-1.5 uppercase">
        {label}
        {required && <span className="text-[#C7A86A] font-bold"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600 font-medium">{error}</span>}
    </label>
  );
}

export default EnquiryModal;
