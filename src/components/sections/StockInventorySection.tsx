import React from 'react';
import { PackageCheck, Truck, ShieldCheck, Layers, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';
import { WhatsAppButton } from '../common/WhatsAppButton';

export const StockInventorySection: React.FC = () => {
  const stockPhotos = [
    {
      src: '/stock/stock-covers-1.jpg',
      alt: 'Presiment Branded Garment Covers & Stock Storage',
      cols: 'md:col-span-6',
      aspect: 'aspect-[4/3]',
    },
    {
      src: '/stock/stock-dispatch-4.jpg',
      alt: 'Presiment Wholesale Order Packaging & Dispatch',
      cols: 'md:col-span-6',
      aspect: 'aspect-[4/3]',
    },
    {
      src: '/stock/stock-warehouse-2.jpg',
      alt: 'Multi-Level Presiment Warehouse Hall Delhi',
      cols: 'md:col-span-6',
      aspect: 'aspect-[16/10]',
    },
    {
      src: '/stock/stock-rack-3.jpg',
      alt: 'Ready Suiting & Blazer Bulk Racks',
      cols: 'md:col-span-6',
      aspect: 'aspect-[16/10]',
    },
  ];

  return (
    <section id="stock" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <SectionHeader
          label="Wholesale Capacity & Logistics"
          segments={[
            { text: 'Ready stock &' },
            { text: 'high-volume dispatch facility.', isSerifItalic: true },
          ]}
          description="We maintain ready-to-ship inventory across all major suiting and ethnic categories. Complete with custom PRESIMENT branded garment covers for retail-ready store delivery."
        />

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex items-center justify-between mb-4 md:hidden text-xs font-mono text-[#8C733E] font-bold">
          <span>Swipe Warehouse Stock Side-by-Side →</span>
          <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
        </div>

        {/* Stock Photo Bento Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-6 md:grid md:grid-cols-12 md:gap-8 md:overflow-visible md:pb-0">
          {stockPhotos.map((photo, index) => (
            <div key={index} className={`w-[85vw] md:w-auto shrink-0 snap-center ${photo.cols}`}>
              <FadeInView delay={index * 0.08}>
                <div className={`group relative ${photo.aspect} w-full rounded-2xl md:rounded-3xl overflow-hidden glass-card glass-card-hover p-1.5`}>
                  <div className="w-full h-full rounded-xl md:rounded-2xl overflow-hidden relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </div>
              </FadeInView>
            </div>
          ))}
        </div>

        {/* Badges & Action Banner */}
        <FadeInView delay={0.3}>
          <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 space-y-8 border border-black/15 shadow-xl bg-white/90">
            {/* 4 Logistics Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-black/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                  <PackageCheck className="w-5 h-5 text-[#8C733E]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A181C] uppercase tracking-wider">Branded Packaging</h4>
                  <p className="text-xs text-[#38343C] font-normal mt-0.5">Includes PRESIMENT suit covers & hangers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                  <Truck className="w-5 h-5 text-[#8C733E]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A181C] uppercase tracking-wider">Pan-India Dispatch</h4>
                  <p className="text-xs text-[#38343C] font-normal mt-0.5">Rapid logistics to all major Indian cities.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                  <Layers className="w-5 h-5 text-[#8C733E]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A181C] uppercase tracking-wider">Batch MOQ: 20 Pcs</h4>
                  <p className="text-xs text-[#38343C] font-normal mt-0.5">Flexible batch ordering for retailers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-5 h-5 text-[#8C733E]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A181C] uppercase tracking-wider">Quality Audited</h4>
                  <p className="text-xs text-[#38343C] font-normal mt-0.5">100% pre-dispatch seam & finish check.</p>
                </div>
              </div>
            </div>

            {/* Banner Action */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pt-2">
              <div className="space-y-1 text-center lg:text-left">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A181C]">Need immediate bulk stock for your store?</h3>
                <p className="text-xs text-[#38343C] font-normal">Inquire now to get current ready-stock lists and seasonal catalogue availability.</p>
              </div>

              <WhatsAppButton
                variant="primary"
                size="md"
                message="Hi PRESIMENT team, please share your current ready-stock inventory list and bulk dispatch lead times."
                fullWidth
              >
                Inquire for Bulk Stock Dispatch
              </WhatsAppButton>
            </div>
          </div>
        </FadeInView>

      </div>
    </section>
  );
};
