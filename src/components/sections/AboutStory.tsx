import React from 'react';
import { Award, ShieldCheck, Layers, Building2, CheckCircle2, Quote } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';
import { siteConfig } from '../../config/site';

export const AboutStory: React.FC = () => {
  const highlights = [
    {
      title: '30+ Years Manufacturing Heritage',
      desc: 'Established in 1995 by Parmod Kumar Jain in Gandhi Nagar, Delhi.',
      icon: Building2,
    },
    {
      title: '20 Pieces Flexible Wholesale MOQ',
      desc: 'Tailored order batching designed for multi-brand stores & retailers.',
      icon: Layers,
    },
    {
      title: 'Top Mill & Imported Fabric Line',
      desc: 'Crafted using top Indian mill suiting & premium imported fabrics.',
      icon: ShieldCheck,
    },
    {
      title: 'Pan-India Supply & Distribution Network',
      desc: 'Supplying major retail hubs & wholesalers across all major cities.',
      icon: Award,
    },
  ];

  return (
    <section id="about" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <SectionHeader
          label="Our Heritage & Founders"
          segments={[
            { text: 'Three decades of' },
            { text: 'craftsmanship & trust.', isSerifItalic: true },
          ]}
          description="Founded in 1995 by Parmod Kumar Jain in Gandhi Nagar, Delhi. PRESIMENT by President Men's Wear has grown into one of India's premier B2B menswear manufacturing units."
        />

        {/* Single Main Story Card with Embedded Points */}
        <div className="max-w-4xl mx-auto space-y-8">
          <FadeInView delay={0.1}>
            <div className="glass-card rounded-3xl p-8 sm:p-10 md:p-12 space-y-8 bg-white/90 border border-black/15 shadow-xl">
              {/* Badge & Title */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8C733E] font-bold bg-white px-3.5 py-1.5 rounded-full border border-black/10 shadow-xs">
                  <Award className="w-4 h-4" />
                  <span>ESTABLISHED 1995 • PARMOD KUMAR JAIN</span>
                </div>
                
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A181C] tracking-tight leading-snug">
                  Built on Integrity, Quality & Direct Manufacturer Pricing
                </h3>
                
                <p className="text-sm sm:text-base text-[#38343C] font-normal leading-relaxed">
                  {siteConfig.placeholders.brandStory}
                </p>
              </div>

              {/* Key Bullet Points Section (Under Main Paragraph) */}
              <div className="pt-4 border-t border-black/10 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8C733E] font-bold">
                  Core Manufacturing Pillars:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {highlights.map((item, idx) => {
                    const IconComp = item.icon;
                    return (
                      <div key={idx} className="flex items-start gap-3 bg-white/80 p-4 rounded-2xl border border-black/10 shadow-2xs">
                        <div className="w-9 h-9 rounded-xl bg-white border border-black/10 flex items-center justify-center text-[#8C733E] shrink-0 mt-0.5 shadow-2xs">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <h5 className="text-sm font-bold text-[#1A181C] flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8C733E] shrink-0" />
                            <span>{item.title}</span>
                          </h5>
                          <p className="text-xs text-[#524E58] font-normal leading-normal">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Founder's Message Card */}
          <FadeInView delay={0.2}>
            <div className="glass-card rounded-3xl p-8 sm:p-10 md:p-12 bg-white/95 border border-black/15 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Founder Photo Column (Clean photo without text overlay) */}
              <div className="md:col-span-5 relative group">
                <div className="relative rounded-2xl overflow-hidden border border-black/15 shadow-lg aspect-[4/3] md:aspect-[3/4]">
                  <img
                    src="/founder-parmod-jain.jpg"
                    alt="Parmod Kumar Jain - Founder PRESIMENT"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Founder Message Text Column */}
              <div className="md:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7A0026] font-bold bg-white px-3.5 py-1.5 rounded-full border border-black/10 shadow-xs">
                  <Quote className="w-4 h-4 text-[#8C733E]" />
                  <span>FOUNDER'S MESSAGE & VISION</span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-[#1A181C] tracking-tight leading-snug">
                  "Growing Together With Trust at the Heart of Everything We Do."
                </h4>

                <div className="space-y-3 text-xs sm:text-sm text-[#38343C] font-normal leading-relaxed border-l-2 border-[#8C733E] pl-4">
                  <p>
                    At PRESIMENT, our vision for the next five years is simple — to grow with our customers, strengthen our relationships, and continue delivering products they can trust.
                  </p>
                  <p>
                    We will keep evolving with fashion while staying committed to quality, innovation, reliable service, and customer satisfaction. For us, true growth is not just about selling more; it is about earning repeat business, building long-term partnerships, and creating value for every retailer and wholesaler associated with us.
                  </p>
                  <p className="font-semibold text-[#1A181C]">
                    Our goal is to grow together, with trust at the heart of everything we do.
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                  <div>
                    <span className="block font-bold text-sm text-[#1A181C]">Parmod Kumar Jain</span>
                    <span className="text-xs font-mono text-[#8C733E]">Founder, PRESIMENT (Estd. 1995)</span>
                  </div>
                  <span className="text-xs font-mono text-gray-500">Gandhi Nagar, Delhi</span>
                </div>
              </div>

            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
};
