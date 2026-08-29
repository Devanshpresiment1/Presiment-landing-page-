import React from 'react';
import { ClothingTextileBackground } from '../components/common/ClothingTextileBackground';
import { TailoringCursorTrail } from '../components/common/TailoringCursorTrail';
import { Hero } from '../components/sections/Hero';
import { CollectionsShowcase } from '../components/sections/CollectionsShowcase';
import { TargetAudience } from '../components/sections/TargetAudience';
import { ShowroomSection } from '../components/sections/ShowroomSection';
import { StockInventorySection } from '../components/sections/StockInventorySection';
import { AboutStory } from '../components/sections/AboutStory';
import { GoogleReviewsSection } from '../components/sections/GoogleReviewsSection';
import { B2BCtaSection } from '../components/sections/B2BCtaSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <main className="relative w-full overflow-hidden bg-[#F5F3EC] text-[#1A181C]">
      {/* Signature Golden Tailoring Stitch & Needle Cursor Animation */}
      <TailoringCursorTrail />

      {/* Floating Animated Clothing & Suiting Satin Silk Background Canvas */}
      <ClothingTextileBackground />

      {/* Main Page Sections in User Specified Order */}
      <div className="relative z-10">
        {/* 1. Hero (Original Dark Campaign) */}
        <Hero />

        {/* 2. Collections Showcase */}
        <CollectionsShowcase />

        {/* 3. Why Choose Us (7 Reasons) */}
        <TargetAudience />

        {/* 4. Showroom + Stock Proof */}
        <ShowroomSection />
        <StockInventorySection />

        {/* 5. About Legacy Story & Founder's Message */}
        <AboutStory />

        {/* 6. Google Reviews Testimonials Section (Directly Below Founder's Message) */}
        <GoogleReviewsSection />

        {/* 7. Inquiry Form / WhatsApp Channel */}
        <B2BCtaSection />
        <ContactSection />
      </div>
    </main>
  );
};
