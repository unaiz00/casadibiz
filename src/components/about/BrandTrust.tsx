import Image from "next/image";
import { Star, Quote, Instagram } from "lucide-react";

const brandWordmarks = [
  { name: "MAISON DE LUXE", font: "tracking-[0.25em]" },
  { name: "NOIR PARFUMS", font: "tracking-[0.2em]" },
  { name: "L'ÉTOILE JEWELLERY", font: "tracking-[0.18em]" },
  { name: "AURA ATELIER", font: "tracking-[0.22em]" },
  { name: "ROYAL DATES", font: "tracking-[0.25em]" },
];

const galleryThumbnails = [
  { src: "/assets/about1.webp", alt: "Luxury rigid packaging set" },
  { src: "/assets/imsec2.jpeg", alt: "Jewellery box and velvet pouch showcase" },
  { src: "/assets/about2.webp", alt: "Bespoke corporate gifting packaging" },
  { src: "/assets/imagesec.jpeg", alt: "Embossed boutique shopping bag" },
];

export function BrandTrust() {
  return (
    <section className="relative w-full bg-[#FAF8F5] py-14 sm:py-16 lg:py-20 text-[#0F2744] border-t border-[#C7A86A]/20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Heading with subtle gold lines */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10 sm:mb-12">
          <div className="h-[1px] w-10 sm:w-20 md:w-28 bg-[#C7A86A]/40" />
          <h2 className="font-display font-serif text-2xl sm:text-3xl lg:text-4xl text-[#0F2744] font-normal tracking-tight text-center">
            Trusted by Brands Across UAE
          </h2>
          <div className="h-[1px] w-10 sm:w-20 md:w-28 bg-[#C7A86A]/40" />
        </div>

        {/* Brand Wordmark Placeholders */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 items-center justify-center pb-12 sm:pb-14 border-b border-[#C7A86A]/20 opacity-70">
          {brandWordmarks.map((brand, idx) => (
            <div
              key={idx}
              className="text-center font-serif text-xs sm:text-[13px] md:text-sm font-semibold uppercase text-[#0F2744] tracking-widest hover:text-[#C7A86A] transition-colors py-2"
            >
              {brand.name}
            </div>
          ))}
        </div>

        {/* Lower Row: Testimonial Card (Left) + Instagram Work Gallery (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 sm:pt-12">
          {/* Testimonial Card (approx. 50% / 6 cols) */}
          <div className="lg:col-span-6 bg-[#F6F0E8] rounded-2xl p-7 sm:p-9 border border-[#C7A86A]/25 relative shadow-sm">
            <Quote className="w-8 h-8 text-[#C7A86A]/40 mb-4" />

            <div className="flex items-center gap-1 mb-4 text-[#C7A86A]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C7A86A] text-[#C7A86A]" />
              ))}
            </div>

            <blockquote className="font-serif text-lg sm:text-xl lg:text-[22px] leading-relaxed text-[#0F2744] italic font-normal mb-5">
              &ldquo;Exceptional quality and professional service! CASA DI BIZ truly understands luxury packaging.&rdquo;
            </blockquote>

            <p className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#C7A86A]">
              — Boutique Brand, Dubai
            </p>
          </div>

          {/* Instagram Work Gallery (approx. 50% / 6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[#C7A86A] text-xs uppercase tracking-[0.25em] font-semibold">
                LATEST ATELIER HIGHLIGHTS
              </span>
              <a
                href="https://www.instagram.com/casadibiz?cplk=cnE5NjQ3ZHRzMHNl"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#C7A86A] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C7A86A]" />
                <span>@casadibiz</span>
              </a>
            </div>

            {/* 4 Small Square Thumbnails */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {galleryThumbnails.map((item, idx) => (
                <a
                  key={idx}
                  href="https://www.instagram.com/casadibiz?cplk=cnE5NjQ3ZHRzMHNl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-lg overflow-hidden bg-[#0F2744] border border-[#C7A86A]/20 shadow-sm"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 12vw, 22vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#0F2744]/20 group-hover:bg-[#0F2744]/40 transition-colors" />
                </a>
              ))}
            </div>
            <p className="text-[11.5px] text-[#0F2744]/60 font-light mt-2.5 text-right">
              Explore our portfolio on Instagram
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
