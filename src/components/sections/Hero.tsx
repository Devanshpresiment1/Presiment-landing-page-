import React from 'react';
import { Phone, ArrowDownRight, Award } from 'lucide-react';
import { WordsPullUpMultiStyle } from '../animations/WordsPullUpMultiStyle';
import { ScrollRevealText } from '../animations/ScrollRevealText';
import { FadeInView } from '../animations/FadeInView';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { siteConfig } from '../../config/site';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 md:px-12 bg-black overflow-hidden">
      {/* User's Campaign Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-campaign.jpg"
          alt="PRESIMENT Campaign Mannequins"
          className="w-full h-full object-cover object-center opacity-80 brightness-90 transition-all duration-1000"
        />
        
        {/* Gradients for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8 md:space-y-10">
        
        {/* Top Badges */}
        <ScrollRevealText>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-black/80 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-full text-xs font-mono tracking-wider text-[#DEDBC8] shadow-2xl">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Award className="w-4 h-4 text-[#B9A77A]" />
              ESTABLISHED 1995 BY PARMOD KUMAR JAIN
            </span>
            <span className="text-[#B9A77A] hidden sm:inline">•</span>
            <span className="hidden sm:inline-block text-white font-semibold">GANDHI NAGAR, DELHI</span>
          </div>
        </ScrollRevealText>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white leading-[1.1] max-w-5xl mx-auto drop-shadow-2xl">
          <WordsPullUpMultiStyle
            segments={[
              { text: 'PRESIMENT' },
              { text: 'menswear suiting', isSerifItalic: true, className: 'text-[#DEDBC8]' },
              { text: '& ethnic wholesale.' },
            ]}
          />
        </h1>

        {/* Hero Subtitle Description */}
        <ScrollRevealText delay={0.2}>
          <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-white font-normal leading-relaxed drop-shadow-lg">
            Manufacturing Men's Coat Suits, Blazers, Modi Jackets, and Indo Western. Supplying major retail chains pan-India with imported & top-mill fabrics.
          </p>
        </ScrollRevealText>

        {/* Hero CTAs */}
        <ScrollRevealText delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {/* Primary WhatsApp CTA */}
            <WhatsAppButton
              variant="primary"
              size="lg"
              message={siteConfig.defaultMessages.generalInquiry}
              fullWidth
            >
              Connect on WhatsApp
            </WhatsAppButton>

            {/* Direct Call Button (No Phone Number Text) */}
            <a
              href={`tel:${siteConfig.phoneRaw || '+919220414600'}`}
              className="flex items-center justify-center gap-2.5 bg-black/80 hover:bg-black text-white px-7 py-4 rounded-full font-bold text-sm uppercase tracking-wider border border-white/30 hover:border-white transition-all duration-300 active:scale-95 shadow-xl w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-[#B9A77A]" />
              <span>Call Us</span>
            </a>

            {/* Secondary Explore Catalogue Anchor */}
            <a
              href="#collections"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-[#DEDBC8] hover:text-white px-7 py-4 rounded-full font-bold text-sm uppercase tracking-wider border border-white/20 transition-all duration-300 active:scale-95 shadow-xl w-full sm:w-auto backdrop-blur-md"
            >
              <span>Explore Range</span>
              <ArrowDownRight className="w-4 h-4 text-[#B9A77A]" />
            </a>
          </div>
        </ScrollRevealText>

        {/* Trust Indicators Bar */}
        <FadeInView delay={0.5}>
          <div className="pt-6 border-t border-white/15 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-black/80 backdrop-blur-md p-3 rounded-2xl border border-white/15">
              <span className="block text-white font-bold text-base sm:text-lg">30+ Years</span>
              <span className="text-[11px] font-mono text-gray-200">Manufacturing Legacy</span>
            </div>
            <div className="bg-black/80 backdrop-blur-md p-3 rounded-2xl border border-white/15">
              <span className="block text-white font-bold text-base sm:text-lg">20 Pieces</span>
              <span className="text-[11px] font-mono text-gray-200">Flexible Wholesale MOQ</span>
            </div>
            <div className="bg-black/80 backdrop-blur-md p-3 rounded-2xl border border-white/15">
              <span className="block text-white font-bold text-base sm:text-lg">Imported Fabrics</span>
              <span className="text-[11px] font-mono text-gray-200">Top Indian & Global Mills</span>
            </div>
            <div className="bg-black/80 backdrop-blur-md p-3 rounded-2xl border border-white/15">
              <span className="block text-white font-bold text-base sm:text-lg">Pan-India Supply</span>
              <span className="text-[11px] font-mono text-gray-200">Fast Express Dispatch</span>
            </div>
          </div>
        </FadeInView>

      </div>
    </section>
  );
};
