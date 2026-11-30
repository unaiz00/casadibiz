import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AboutHero } from "@/components/about/AboutHero";
import { OurStory } from "@/components/about/OurStory";
import { WhoWeWorkWith } from "@/components/about/WhoWeWorkWith";
import { HowWeWork } from "@/components/about/HowWeWork";
import { PackagingProjects } from "@/components/about/PackagingProjects";
import { AboutCTA } from "@/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Us — Casa Di Biz | Bespoke Luxury Packaging Manufacturer",
  description: "Learn about Casa Di Biz, a bespoke luxury packaging manufacturer specializing in rigid boxes, boutique paper bags, velvet pouches, and premium ribbons in the UAE.",
  openGraph: {
    title: "About Us — Casa Di Biz",
    description: "Learn about Casa Di Biz, a bespoke luxury packaging manufacturer specializing in rigid boxes, boutique paper bags, velvet pouches, and premium ribbons in the UAE.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F6F0E8] text-[#0F2744]">
      {/* Global CSS adjustments for mobile carousels */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {/* Global Header */}
      <SiteHeader />

      <main className="w-full overflow-hidden">
        {/* 2. Hero Section (Compact ~280–320px, deep navy with herof1.webp) */}
        <AboutHero />

        {/* 3. Our Story + Why Choose Casa Di Biz (Two-column, 6 features) */}
        <OurStory />

        {/* 4. Who We Work With (8 category cards with mobile carousel) */}
        <WhoWeWorkWith />

        {/* 5. How We Work (Full-width deep navy with 5 process steps) */}
        <HowWeWork />

        {/* 6. Real Packaging Projects + Production Timeline (4 project gallery + MOQ card) */}
        <PackagingProjects />

        {/* 8. Final CTA (Curved Navy Section) & 9. Contact Information Strip */}
        <AboutCTA />
      </main>

      {/* Global Footer */}
      <SiteFooter />
    </div>
  );
}
