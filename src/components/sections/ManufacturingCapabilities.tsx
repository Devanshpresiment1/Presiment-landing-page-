import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';
import { siteConfig } from '../../config/site';

export const ManufacturingCapabilities: React.FC = () => {
  const capabilities = [
    {
      title: '30+ Years Wholesale Unit',
      subtitle: 'Established in 1995 by Parmod Kumar Jain in Gandhi Nagar, Delhi.',
      description: 'Three decades of specialized suiting and ethnic menswear manufacturing. We supply major retail chains and wholesalers across all key Indian commercial hubs.',
      specPlaceholder: 'ESTABLISHED: 1995 | DELHI HUB',
      tag: 'HERITAGE UNIT',
    },
    {
      title: 'Imported & Mill-Grade Fabrics',
      subtitle: 'Zero compromises on textile weight, luster, or seam strength.',
      description: 'All fabrics used across our Coat Suits, Blazers, and Modi Jackets are sourced exclusively from top Indian mills or imported for premium feel.',
      specPlaceholder: 'FABRIC: IMPORTED & TOP MILLS',
      tag: 'TEXTILE STANDARD',
    },
    {
      title: 'Massive Design Portfolio',
      subtitle: 'Widest range and trend selection engineered for high retail turnover.',
      description: 'From 2-piece and 3-piece executive suits to textured jacquard blazers and Modi waistcoats—our catalogue offers unprecedented variety.',
      specPlaceholder: 'CATALOGUE: SUITS, BLAZERS, MODI JACKETS',
      tag: 'PRODUCT RANGE',
    },
    {
      title: 'Flexible 20-Piece MOQ',
      subtitle: 'Commercial batching tailored for retail store procurement.',
      description: 'Minimum Order Quantity is 20 pieces per order. Perfect for multi-brand stores, regional wholesalers, and boutique stockists expanding their collection.',
      specPlaceholder: 'MOQ: 20 PIECES PER ORDER',
      tag: 'COMMERCIAL TERMS',
    },
  ];

  return (
    <section id="manufacturing" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <SectionHeader
          label="Presiment Manufacturing Pillars"
          segments={[
            { text: 'Built for businesses that' },
            { text: 'value quality & consistency.', isSerifItalic: true },
          ]}
          description="Operating from Delhi's central textile manufacturing zone, PRESIMENT delivers high-volume menswear suiting and ethnic wear engineered for retail success."
        />

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex items-center justify-between mb-4 md:hidden text-xs font-mono text-[#8C733E] font-bold">
          <span>Swipe Pillars Side-by-Side →</span>
          <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
        </div>

        {/* Capabilities Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-6 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0">
          {capabilities.map((item, index) => (
            <div key={item.title} className="w-[85vw] md:w-auto shrink-0 snap-center">
              <FadeInView delay={index * 0.1}>
                <div className="group relative glass-card glass-card-hover rounded-3xl p-6 md:p-10 flex flex-col justify-between h-full space-y-6">
                  
                  {/* Top Badge & Tag */}
                  <div className="flex items-center justify-between border-b border-black/10 pb-4">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C733E] font-bold">
                      {item.tag}
                    </span>
                    <span className="text-[10px] font-mono text-[#524E58] bg-white px-3 py-1 rounded-full border border-black/10 shadow-xs">
                      {siteConfig.brandName} EXCELLENCE
                    </span>
                  </div>

                  {/* Main Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1A181C] tracking-tight group-hover:text-[#8C733E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#7A0026] leading-snug">
                      {item.subtitle}
                    </p>
                    <p className="text-xs md:text-sm text-[#38343C] font-normal leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Specification Badge */}
                  <div className="pt-4 border-t border-black/10">
                    <div className="inline-block text-[10px] font-mono tracking-widest text-[#1A181C] font-semibold bg-white px-3.5 py-1.5 rounded-lg border border-black/10 shadow-xs">
                      {item.specPlaceholder}
                    </div>
                  </div>
                </div>
              </FadeInView>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
