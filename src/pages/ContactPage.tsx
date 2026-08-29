import React from 'react';
import { ContactSection } from '../components/sections/ContactSection';
import { B2BCtaSection } from '../components/sections/B2BCtaSection';

export const ContactPage: React.FC = () => {
  return (
    <main className="pt-24 min-h-screen bg-black text-[#E1E0CC]">
      <ContactSection />
      <B2BCtaSection />
    </main>
  );
};
