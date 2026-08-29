import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { FadeInView } from '../animations/FadeInView';
import { siteConfig } from '../../config/site';

export const B2BCtaSection: React.FC = () => {
  return (
    <section className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <FadeInView>
          <div className="glass-card rounded-3xl p-8 sm:p-12 md:p-16 border border-black/15 shadow-2xl relative overflow-hidden bg-white/95">
            <div className="relative z-10 max-w-3xl space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8C733E] font-bold bg-white px-3.5 py-1.5 rounded-full border border-black/10 shadow-xs">
                <Award className="w-4 h-4" />
                <span>DIRECT FACTORY WHOLESALE DESK</span>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A181C] leading-tight">
                Ready to Stock India's Most Trusted Menswear Range?
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base md:text-lg text-[#38343C] font-normal leading-relaxed">
                Connect directly with Parmod Kumar Jain's manufacturing desk in Gandhi Nagar, Delhi. Request seasonal catalogues, custom batch quotes, and fabric swatch sets for your retail store.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#524E58] pt-2">
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-black/10 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#8C733E]" />
                  Quality Audited Finishing
                </span>
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-black/10 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#8C733E]" />
                  Direct WhatsApp Catalogue
                </span>
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-black/10 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#8C733E]" />
                  Pan-India Express Dispatch
                </span>
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <WhatsAppButton
                  variant="primary"
                  size="lg"
                  message={siteConfig.defaultMessages.catalogueRequest}
                  fullWidth
                >
                  Request Wholesale Catalogue
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};
