import React from 'react';
import { AboutStory } from '../components/sections/AboutStory';
import { ManufacturingCapabilities } from '../components/sections/ManufacturingCapabilities';
import { CraftsmanshipVisualStory } from '../components/sections/CraftsmanshipVisualStory';
import { B2BCtaSection } from '../components/sections/B2BCtaSection';

export const AboutPage: React.FC = () => {
  return (
    <main className="pt-24 min-h-screen bg-black text-[#E1E0CC]">
      <AboutStory />
      <ManufacturingCapabilities />
      <CraftsmanshipVisualStory />
      <B2BCtaSection />
    </main>
  );
};
