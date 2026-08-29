import React from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { siteConfig } from '../../config/site';

export const ShowroomSection: React.FC = () => {
  const showroomPhotos = [
    {
      src: '/showroom/showroom-desk.jpg',
      alt: 'PRESIMENT Gandhi Nagar Showroom Desk',
      cols: 'md:col-span-7',
      height: 'h-[280px] sm:h-[360px] md:h-[420px]',
    },
    {
      src: '/showroom/showroom-1.jpg',
      alt: 'PRESIMENT Double Decker Showroom Floor',
      cols: 'md:col-span-5',
      height: 'h-[280px] sm:h-[360px] md:h-[420px]',
    },
    {
      src: '/showroom/showroom-2.jpg',
      alt: 'PRESIMENT Wholesale Inventory Rack',
      cols: 'md:col-span-4',
      height: 'h-[240px] sm:h-[300px] md:h-[340px]',
    },
    {
      src: '/showroom/showroom-3.jpg',
      alt: 'PRESIMENT Glass Selection Counters',
      cols: 'md:col-span-4',
      height: 'h-[240px] sm:h-[300px] md:h-[340px]',
    },
    {
      src: '/showroom/showroom-4.jpg',
      alt: 'PRESIMENT Modern VIP Selection Lounge',
      cols: 'md:col-span-4',
      height: 'h-[240px] sm:h-[300px] md:h-[340px]',
    },
  ];

  return (
    <section id="showroom" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <SectionHeader
          label="Physical Presence & Infrastructure"
          segments={[
            { text: 'Visit our Gandhi Nagar' },
            { text: 'showroom & wholesale unit.', isSerifItalic: true },
          ]}
          description="Built on 30+ years of manufacturing legacy. We invite B2B buyers, wholesalers, and retail store owners to inspect our massive inventory in Delhi."
        />

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex items-center justify-between mb-4 md:hidden text-xs font-mono text-[#8C733E] font-bold">
          <span>Swipe Showroom Photos Side-by-Side →</span>
          <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
        </div>

        {/* Showroom Photo Bento Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-6 md:grid md:grid-cols-12 md:gap-8 md:overflow-visible md:pb-0">
          {showroomPhotos.map((photo, index) => (
            <div key={index} className={`w-[85vw] md:w-auto shrink-0 snap-center ${photo.cols}`}>
              <FadeInView delay={index * 0.08}>
                <div className={`group relative ${photo.height} w-full rounded-2xl md:rounded-3xl overflow-hidden glass-card glass-card-hover p-1.5`}>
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

        {/* Address Banner */}
        <FadeInView delay={0.3}>
          <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border border-black/15 shadow-xl bg-white/90">
            <div className="space-y-3 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8C733E] font-bold bg-white px-3.5 py-1 rounded-full border border-black/10 shadow-xs">
                <MapPin className="w-3.5 h-3.5" />
                <span>GANDHI NAGAR MANUFACTURING HUB</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1A181C] tracking-tight">
                {siteConfig.address.fullAddress}
              </h3>
              <p className="text-xs md:text-sm text-[#38343C] font-normal">
                Supplying major Indian retail markets pan-India. Open for direct buyer visits, collection trials, and bulk order discussions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
              <WhatsAppButton
                variant="primary"
                size="md"
                message="Hi PRESIMENT team, I would like to schedule a visit to your Gandhi Nagar Delhi showroom."
                fullWidth
              >
                Schedule Showroom Visit
              </WhatsAppButton>
            </div>
          </div>
        </FadeInView>

      </div>
    </section>
  );
};
