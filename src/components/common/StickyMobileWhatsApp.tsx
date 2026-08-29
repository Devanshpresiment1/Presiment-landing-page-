import React from 'react';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { getWhatsAppLink } from '../../utils/whatsapp';
import { siteConfig } from '../../config/site';

export const StickyMobileWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden pointer-events-auto">
      <a
        href={getWhatsAppLink(siteConfig.defaultMessages.generalInquiry)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between bg-[#101010]/95 backdrop-blur-md border border-[#DEDBC8]/30 text-[#DEDBC8] px-4 py-3.5 rounded-full shadow-2xl shadow-black/80 active:scale-98 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#25D366] text-black flex items-center justify-center font-bold">
            <MessageCircle className="w-5 h-5 fill-black/10" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              B2B Direct Channel
            </span>
            <span className="text-[11px] text-gray-400">
              Speak with Wholesale Team
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-[#DEDBC8] bg-[#1A1A1A] px-3 py-1.5 rounded-full border border-[#2A2A2A]">
          <span>WhatsApp</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </a>
    </div>
  );
};
