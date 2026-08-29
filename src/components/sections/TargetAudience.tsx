import React from 'react';
import { 
  Building2, 
  Store, 
  ShieldCheck, 
  TrendingUp, 
  Layers, 
  MessageCircle, 
  HeartHandshake,
  ChevronRight
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';

export const TargetAudience: React.FC = () => {
  const whyChooseUsPoints = [
    {
      title: 'Direct Manufacturer Coordination',
      desc: 'Work directly with the manufacturing team for smoother communication, product selection and bulk-order discussions.',
      icon: Building2,
      num: '01',
    },
    {
      title: 'Retail-Ready Ethnic Wear Collections',
      desc: 'Explore men’s ethnic wear designed around festive, wedding and occasion-driven retail demand.',
      icon: Store,
      num: '02',
    },
    {
      title: 'Consistent Quality & Finishing',
      desc: 'Focus on dependable stitching, fabric quality, finishing and fit across repeat B2B orders.',
      icon: ShieldCheck,
      num: '03',
    },
    {
      title: 'Fresh Designs for Changing Demand',
      desc: 'Regularly introduce new styles and collections to help retailers keep their assortment relevant.',
      icon: TrendingUp,
      num: '04',
    },
    {
      title: 'Multiple Styles Under One Roof',
      desc: 'Source different men’s ethnic wear categories from one supplier and simplify your buying process.',
      icon: Layers,
      num: '05',
    },
    {
      title: 'Easy Catalogue & Order Support',
      desc: 'Get latest designs, product details and order assistance directly through WhatsApp.',
      icon: MessageCircle,
      num: '06',
    },
    {
      title: 'Built for Long-Term B2B Partnerships',
      desc: 'We focus on reliable communication, consistent supply and relationships that grow beyond a single order.',
      icon: HeartHandshake,
      num: '07',
    },
  ];

  return (
    <section id="why-us" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <SectionHeader
          label="Why Choose PRESIMENT"
          segments={[
            { text: '7 Reasons why retailers' },
            { text: 'partner with our unit.', isSerifItalic: true },
          ]}
          description="Engineered specifically for B2B buyers, wholesalers, and retail store owners who seek reliability, superior fabric finishing, and direct factory pricing."
        />

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex items-center justify-between mb-4 md:hidden text-xs font-mono text-[#8C733E] font-bold">
          <span>Swipe 7 Reasons Side-by-Side →</span>
          <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
        </div>

        {/* 7 Points Bento */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-6 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {whyChooseUsPoints.map((item, index) => {
            const IconComponent = item.icon;
            const isFullWidth = index === 6;

            return (
              <div 
                key={item.title} 
                className={`w-[85vw] md:w-auto shrink-0 snap-center ${
                  isFullWidth ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <FadeInView delay={index * 0.06}>
                  <div 
                    className="group relative glass-card glass-card-hover rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full space-y-6 shadow-md"
                  >
                    {/* Top Bar: Icon + Number */}
                    <div className="flex items-center justify-between border-b border-black/10 pb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/15 flex items-center justify-center text-[#8C733E] group-hover:scale-110 group-hover:border-[#8C733E] transition-all shadow-sm">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[#8C733E] font-mono text-sm font-bold tracking-widest">
                        {item.num}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2.5">
                      <h3 className="text-lg md:text-xl font-bold text-[#1A181C] tracking-tight leading-snug group-hover:text-[#8C733E] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-[#38343C] font-normal leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </FadeInView>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
