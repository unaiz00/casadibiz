"use client";

import Link from "next/link";

interface CategoryItem {
  label: string;
  img: string;
  slug: string;
  href: string;
  /** Optical centering and scale normalization so artwork aligns cleanly over labels & dividers */
  opticalOffset?: { x: string; y: string; scale: number };
}

const CATEGORIES: CategoryItem[] = [
  {
    label: "Boxes",
    img: "/caticon/boxb.webp",
    slug: "boxes",
    href: "/boxes/#jewellery-boxes",
    opticalOffset: { x: "1.0%", y: "2.3%", scale: 0.92 },
  },
  {
    label: "Bags",
    img: "/caticon/bagb.webp",
    slug: "bags",
    href: "/bags",
    opticalOffset: { x: "-0.6%", y: "0.1%", scale: 1 },
  },
  {
    label: "Pouches",
    img: "/caticon/pouchp.webp",
    slug: "pouches",
    href: "/pouches",
    opticalOffset: { x: "3.5%", y: "-3.1%", scale: 1.01 },
  },
  {
    label: "Wraps",
    img: "/caticon/wrapp.webp",
    slug: "wraps",
    href: "/wraps",
    opticalOffset: { x: "0.2%", y: "0.7%", scale: 1 },
  },
  {
    label: "Ribbons",
    img: "/caticon/ribbonr.webp",
    slug: "ribbons",
    href: "/ribbons",
    opticalOffset: { x: "-2.5%", y: "-1.7%", scale: 1.11 },
  },
  {
    label: "Collections",
    img: "/caticon/clictc.webp",
    slug: "collections",
    href: "/collections",
    opticalOffset: { x: "5.8%", y: "-3.0%", scale: 1.04 },
  },
  {
    label: "Gifting Essentials",
    img: "/caticon/giftg.webp",
    slug: "gifting-essentials",
    href: "/collections/corporate-collection",
    opticalOffset: { x: "-1.1%", y: "-5.2%", scale: 1.04 },
  },
];

export function CategoriesShowcase() {
  return (
    <section
      id="categories"
      className="w-full bg-[#FFFFFF] py-4 sm:py-5 md:py-6 lg:py-6 xl:py-7 transition-colors duration-200"
    >
      {/* Dark Reader extension protection: class="darkreader" tells the extension not to parse or invert these rules */}
      <style
        className="darkreader"
        dangerouslySetInnerHTML={{
          __html: `
            @media (min-width: 1024px) {
              #categories .cat-item:not(:last-child)::after {
                content: "";
                position: absolute;
                right: -6.5px;
                top: 30px;
                width: 0;
                height: 56px;
                border-left: 1px solid #0F2744;
                pointer-events: none;
              }
            }
            @media (min-width: 1280px) {
              #categories .cat-item:not(:last-child)::after {
                right: -10.5px;
                top: 38px;
                height: 64px;
              }
            }
            html[data-darkreader-mode] #categories,
            html[data-darkreader-scheme="dark"] #categories,
            html.darkreader #categories {
              background-color: #101820 !important;
              --darkreader-inline-bgcolor: #101820 !important;
            }
            html[data-darkreader-mode] #categories .cat-icon-tile,
            html[data-darkreader-scheme="dark"] #categories .cat-icon-tile,
            html.darkreader #categories .cat-icon-tile {
              background-color: #FAF8F5 !important;
              background-image: linear-gradient(0deg, #FAF8F5, #FAF8F5) !important;
              --darkreader-inline-bgcolor: #FAF8F5 !important;
              border-radius: 24px !important;
            }
            html[data-darkreader-mode] #categories .cat-icon-label,
            html[data-darkreader-scheme="dark"] #categories .cat-icon-label,
            html.darkreader #categories .cat-icon-label {
              color: #FAF8F5 !important;
              --darkreader-inline-color: #FAF8F5 !important;
            }
            html[data-darkreader-mode] #categories img,
            html[data-darkreader-scheme="dark"] #categories img,
            html.darkreader #categories img {
              filter: none !important;
            }
            html[data-darkreader-mode] #categories .cat-item:not(:last-child)::after,
            html[data-darkreader-scheme="dark"] #categories .cat-item:not(:last-child)::after,
            html.darkreader #categories .cat-item:not(:last-child)::after {
              border-left-color: rgba(229, 213, 181, 0.28) !important;
            }
          `,
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-wrap justify-center gap-y-5 gap-x-2 xs:gap-x-4 sm:gap-y-7 sm:gap-x-6 lg:grid lg:grid-cols-7 lg:gap-y-0 lg:gap-x-3 xl:gap-x-5 items-start">
          {CATEGORIES.map(({ label, img, href, opticalOffset }) => {
            const opticalTransform = opticalOffset
              ? `translate(${opticalOffset.x}, ${opticalOffset.y}) scale(${opticalOffset.scale})`
              : undefined;
            return (
              <Link
                key={label}
                href={href}
                className="group relative cat-item w-[calc((100%-16px)/3)] xs:w-[calc((100%-32px)/3)] sm:w-[calc((100%-72px)/4)] lg:w-auto flex flex-col items-center gap-2.5 sm:gap-3 cursor-pointer text-center"
              >
                <div
                  data-darkreader-ignore=""
                  className="relative w-[88px] h-[88px] xs:w-[106px] xs:h-[106px] sm:w-[124px] sm:h-[124px] md:w-[132px] md:h-[132px] lg:w-[116px] lg:h-[116px] xl:w-[140px] xl:h-[140px] flex items-center justify-center transition-all duration-200 cat-icon-tile darkreader-ignore"
                >
                  <div
                    className="w-full h-full flex items-center justify-center pointer-events-none select-none"
                    style={opticalTransform ? { transform: opticalTransform } : undefined}
                  >
                    <img
                      data-darkreader-ignore=""
                      src={img}
                      alt={label}
                      width={140}
                      height={140}
                      loading="eager"
                      className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-300 group-hover:scale-105 darkreader-ignore"
                    />
                  </div>
                </div>
                <span className="text-[12px] xs:text-[13px] sm:text-[13px] md:text-sm lg:text-[12.5px] xl:text-sm sm:whitespace-nowrap font-medium text-[#0F2744] text-center leading-tight transition-colors duration-200 cat-icon-label">
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoriesShowcase;

