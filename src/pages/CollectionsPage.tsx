import React from 'react';
import { CollectionsShowcase } from '../components/sections/CollectionsShowcase';
import { B2BCtaSection } from '../components/sections/B2BCtaSection';

export const CollectionsPage: React.FC = () => {
  return (
    <main className="pt-24 min-h-screen bg-black text-[#E1E0CC]">
      <CollectionsShowcase />
      <B2BCtaSection />
    </main>
  );
};
