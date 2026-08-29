import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';

export const CraftsmanshipVisualStory: React.FC = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-black text-[#E1E0CC] overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <SectionHeader
          label="Visual Campaign & Finish"
          segments={[
            { text: 'Designed to be noticed.' },
            { text: 'Made to be trusted.', isSerifItalic: true },
          ]}
          description="Every sleeve scye, interior binding, and hand-embroidered motif is executed with commercial rigor. Take a closer look at our textile finish and construction standards."
        />

        {/* Asymmetrical Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          
          {/* Card 1: Large Vertical Hero Shot (7 cols) */}
          <div className="md:col-span-7">
            <FadeInView direction="left">
              <div className="group relative aspect-[4/5] md:aspect-[16/11] rounded-3xl overflow-hidden bg-[#101010] border border-[#1A1A1A]">
                <img
                  src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=80"
                  alt="Precision Tailoring & Embroidery Detail"
                  className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/70 backdrop-blur-md rounded-2xl border border-white/10 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#B9A77A]">
                    PRECISION EMBROIDERY & COLLAR STRUCTURE
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    Micro-stitch wirework & canvas interfacing
                  </h3>
                  <p className="text-xs text-gray-300 font-light">
                    Eliminating collar buckling through high-density fusible canvas and hand-turned placket edges.
                  </p>
                </div>
              </div>
            </FadeInView>
          </div>

          {/* Card 2: Square Textile & Fabric Texture Focus (5 cols) */}
          <div className="md:col-span-5">
            <FadeInView direction="right" delay={0.1}>
              <div className="group relative aspect-[4/5] md:aspect-[16/11] rounded-3xl overflow-hidden bg-[#101010] border border-[#1A1A1A]">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80"
                  alt="Textile Weave & Fabric Luster"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/70 backdrop-blur-md rounded-2xl border border-white/10 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#B9A77A]">
                    FABRIC DISCOVERY
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Pure Silk Chanderi & Jacquard Weaves
                  </h3>
                  <p className="text-xs text-gray-300 font-light">
                    Sourced directly from master weave clusters for rich hand-feel and vibrant color retention.
                  </p>
                </div>
              </div>
            </FadeInView>
          </div>

          {/* Card 3: Wide Full Banner Silhouette (12 cols) */}
          <div className="md:col-span-12">
            <FadeInView delay={0.2}>
              <div className="group relative h-80 md:h-[400px] rounded-3xl overflow-hidden bg-[#101010] border border-[#1A1A1A]">
                <img
                  src="/hero-campaign.jpg"
                  alt="Presiment Complete Men's Lineup"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

                <div className="absolute inset-y-0 left-0 max-w-xl p-8 md:p-12 flex flex-col justify-center space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#B9A77A]">
                    MASS-PRODUCTION FIT CONSISTENCY
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
                    Standardized sizing matrices across all S–XXL bulk orders.
                  </h3>
                  <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
                    We eliminate retail return friction by ensuring exact chest-to-waist drop ratios and pre-shrunk lining standards across every production run.
                  </p>
                </div>
              </div>
            </FadeInView>
          </div>

        </div>
      </div>
    </section>
  );
};
