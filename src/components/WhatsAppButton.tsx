"use client";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971563374248"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact CASA DI BIZ on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:scale-110 active:scale-95 transition-all duration-300 group"
    >
      <img
        src="/icons/whatsapp.webp"
        alt="WhatsApp"
        className="w-full h-full object-contain select-none pointer-events-none drop-shadow-sm"
      />
    </a>
  );
}

export default WhatsAppButton;
