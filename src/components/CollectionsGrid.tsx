import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface CollectionItem {
  tag: string;
  title: string;
  desc: string;
  buttonText: string;
  image: string;
  bgColor: string;
  textColor?: string;
  titleColor?: string;
  descColor?: string;
  tagColor?: string;
  btnBg: string;
  btnText: string;
  href: string;
  border?: string;
}

const DEFAULT_COLLECTIONS: CollectionItem[] = [
  {
    tag: "LUXURY SERIES",
    title: "Signature Boxes",
    desc: "Custom-designed luxury boxes with refined materials, elegant finishes and personalised branding.",
    buttonText: "EXPLORE RANGE",
    image: "/assets/rigidd.jpeg",
    bgColor: "bg-[#0F2744]",
    border: "border border-[#C7A86A]/20",
    titleColor: "text-[#FAF8F5]",
    descColor: "text-[#FAF8F5]/80",
    tagColor: "text-[#C7A86A]",
    btnBg: "bg-[#C7A86A] hover:bg-[#d8be86]",
    btnText: "text-[#0F2744]",
    href: "/boxes/#jewellery-boxes",
  },
  {
    tag: "BOUTIQUE SERIES",
    title: "Boutique Bags",
    desc: "Premium paper bags with quality handles, sturdy construction and personalised branding.",
    buttonText: "DISCOVER",
    image: "/assets/bags/special2.jpeg",
    bgColor: "bg-[#C7A86A]",
    border: "border border-[#b89555]/35",
    titleColor: "text-[#0F2744]",
    descColor: "text-[#0F2744]/85",
    tagColor: "text-[#0F2744]/75",
    btnBg: "bg-[#0F2744] hover:bg-[#1a385c]",
    btnText: "text-[#FAF8F5]",
    href: "/bags",
  },
  {
    tag: "ELEGANT SERIES",
    title: "Pouches",
    desc: "Custom velvet, satin and fabric pouches designed to complement your products.",
    buttonText: "VIEW ALL",
    image: "/assets/matte_grossinribbed_pouch.jpeg",
    bgColor: "bg-[#F6F0E8]",
    border: "border border-[#C7A86A]/25",
    titleColor: "text-[#0F2744]",
    descColor: "text-[#0F2744]/75",
    tagColor: "text-[#A77B32]",
    btnBg: "bg-[#0F2744] hover:bg-[#1a385c]",
    btnText: "text-[#FAF8F5]",
    href: "/pouches",
  },
  {
    tag: "SIGNATURE SERIES",
    title: "The Curated Collections",
    desc: "Coordinated packaging, ribbons and accessories for a consistent luxury brand experience.",
    buttonText: "EXPLORE RANGE",
    image: "/assets/allimages.jpeg",
    bgColor: "bg-[#C7A86A]",
    border: "border border-[#b89555]/35",
    titleColor: "text-[#0F2744]",
    descColor: "text-[#0F2744]/85",
    tagColor: "text-[#0F2744]/75",
    btnBg: "bg-[#0F2744] hover:bg-[#1a385c]",
    btnText: "text-[#FAF8F5]",
    href: "/collections",
  },
  {
    tag: "STORAGE SERIES",
    title: "Storage Cases",
    desc: "Elegant storage solutions designed to organise and protect valuable collections.",
    buttonText: "EXPLORE RANGE",
    image: "/assets/storage/Leatherette_Stackable_Trays.jpeg",
    bgColor: "bg-[#F6F0E8]",
    border: "border border-[#C7A86A]/25",
    titleColor: "text-[#0F2744]",
    descColor: "text-[#0F2744]/75",
    tagColor: "text-[#A77B32]",
    btnBg: "bg-[#0F2744] hover:bg-[#1a385c]",
    btnText: "text-[#FAF8F5]",
    href: "/collections/jewellery-storage-travel-cases",
  },
  {
    tag: "CORPORATE SERIES",
    title: "Corporate Gifts",
    desc: "Thoughtfully customised corporate packaging and gifts for memorable brand experiences.",
    buttonText: "DISCOVER",
    image: "/assets/giftim.jpeg",
    bgColor: "bg-[#0F2744]",
    border: "border border-[#C7A86A]/20",
    titleColor: "text-[#FAF8F5]",
    descColor: "text-[#FAF8F5]/80",
    tagColor: "text-[#C7A86A]",
    btnBg: "bg-[#C7A86A] hover:bg-[#d8be86]",
    btnText: "text-[#0F2744]",
    href: "/collections/corporate-collection",
  },
];

interface CollectionsGridProps {
  title?: string;
  limit?: number;
  items?: CollectionItem[];
  className?: string;
}

export default function CollectionsGrid({
  title,
  limit,
  items,
  className = "",
}: CollectionsGridProps) {
  const displayItems = (items || DEFAULT_COLLECTIONS).slice(0, limit);

  return (
    <section
      className={`pt-4 sm:pt-5 md:pt-5 lg:pt-6 pb-8 sm:pb-10 md:pb-10 lg:pb-12 bg-white ${className}`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {title !== null && (
          <div className="mb-6 sm:mb-8 md:mb-10">
            <span className="text-[#C7A86A] tracking-[0.3em] font-semibold text-xs uppercase mb-3 block">
              OUR COLLECTIONS
            </span>
            <h2 className="font-display font-serif text-3xl sm:text-4xl md:text-[42px] lg:text-5xl text-[#0F2744] leading-tight font-normal">
              {title || "Packaging Collections"}
            </h2>
          </div>
        )}

        {/* 3-column desktop (3x2), 2-column tablet (2x3), 1-column mobile (1x6) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-5 xl:gap-6 items-stretch">
          {displayItems.map((item, index) => (
            <div
              key={index}
              className={`group relative w-full rounded-[22px] sm:rounded-[24px] p-4.5 xs:p-5 sm:p-5 lg:p-5 xl:p-5.5 flex flex-row items-center justify-between gap-3.5 sm:gap-4 lg:gap-4 xl:gap-4.5 overflow-hidden transition-all duration-400 ease-out shadow-[0_3px_16px_rgba(15,39,68,0.03)] hover:shadow-[0_10px_28px_rgba(15,39,68,0.07)] hover:-translate-y-1 ${item.bgColor} ${item.border || ""}`}
            >
              {/* Left Column: Content (approx. 58% width) */}
              <div className="w-[58%] xs:w-[58%] sm:w-[58%] lg:w-[58%] flex-1 flex flex-col justify-between self-stretch min-w-0 pr-1.5 sm:pr-2">
                <div>
                  <span
                    className={`text-[9.5px] xs:text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] font-semibold block mb-1 sm:mb-1.5 ${item.tagColor || "text-[#C7A86A]"
                      }`}
                  >
                    {item.tag}
                  </span>
                  <h3
                    className={`font-display font-serif text-[18px] xs:text-[19px] sm:text-[20px] md:text-[20px] lg:text-[19px] xl:text-[21px] leading-[1.2] tracking-tight mb-1.5 sm:mb-2 font-normal ${item.titleColor || item.textColor || "text-inherit"
                      }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`font-sans font-light text-[11px] xs:text-[11.5px] sm:text-[12px] lg:text-[11.5px] xl:text-[12px] leading-relaxed ${item.descColor || item.textColor || "text-inherit"
                      }`}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* Bottom-aligned CTA button */}
                <div className="pt-3 sm:pt-3.5 mt-auto">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase transition-all duration-300 shadow-2xs ${item.btnBg} ${item.btnText}`}
                  >
                    <span>{item.buttonText}</span>
                    <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Image (approx. 42% width, centered) */}
              <div className="w-[42%] xs:w-[42%] sm:w-[42%] lg:w-[42%] shrink-0 self-center my-auto flex items-center justify-center">
                <div className="relative w-full aspect-square max-h-[165px] sm:max-h-[175px] rounded-[13px] sm:rounded-[15px] overflow-hidden bg-black/5 shadow-2xs">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 639px) 42vw, (max-width: 1023px) 24vw, 185px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
