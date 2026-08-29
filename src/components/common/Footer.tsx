import React from 'react';
import { Phone, MessageCircle, MapPin, Mail, ArrowUpRight, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { getWhatsAppLink } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  const categories = [
    'Executive 2-Piece & 3-Piece Suits',
    'Presidential 5-Piece Formal Suits',
    'Royal Hand-Embroidered Tuxedos',
    'Double-Breasted & Pinstripe Blazers',
    'Camel Wool Winter Overcoats',
    'Safari 4-Pocket & Crest Modi Jackets',
    'Pure Silk Royal Wedding Sherwanis',
    'Jodhpuri Bandhgala & Shrug Sets',
  ];

  const quickLinks = [
    { name: 'Collection Range', href: '#collections' },
    { name: 'Delhi Showroom', href: '#showroom' },
    { name: 'Ready Stock Facility', href: '#stock' },
    { name: 'Why Choose PRESIMENT', href: '#why-us' },
    { name: 'About Our 30+ Yr Legacy', href: '#about' },
    { name: 'Commercial Inquiry Form', href: '#contact' },
  ];

  return (
    <footer className="relative py-16 px-4 sm:px-6 md:px-12 bg-[#0A0A0A] text-[#E1E0CC] border-t border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#1A1A1A]">
          
          {/* Column 1: Brand Info & Legacy (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-xl shadow-md border border-white/20">
                <img src="/presiment-logo.png" alt="PRESIMENT" className="h-10 w-auto object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-white tracking-widest leading-none">PRESIMENT</h3>
                <span className="text-[10px] font-mono text-[#B9A77A] tracking-wider uppercase block mt-1">
                  PRESIDENT MEN'S WEAR
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed font-light">
              Premier manufacturing and wholesale unit established in 1995 by Parmod Kumar Jain in Gandhi Nagar, Delhi. Specializing in high-volume Men's Suits, Blazers, Modi Jackets, and Ethnic Wear pan-India.
            </p>

            <div className="pt-2 text-xs font-mono space-y-1 text-gray-400">
              <p><strong className="text-[#B9A77A]">Founder:</strong> {siteConfig.founder}</p>
              <p><strong className="text-[#B9A77A]">ESTD:</strong> 1995 (30+ Years)</p>
            </div>

            {/* Social Media Icons */}
            <div className="pt-3 flex items-center gap-3">
              <span className="text-xs font-mono text-[#B9A77A] uppercase tracking-wider font-bold mr-1">Follow Us:</span>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#B9A77A] flex items-center justify-center text-[#E1E0CC] hover:text-[#B9A77A] transition-all"
                title="PRESIMENT Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#B9A77A] flex items-center justify-center text-[#E1E0CC] hover:text-[#B9A77A] transition-all"
                title="PRESIMENT Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Product Categories (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#B9A77A] font-bold">
              Wholesale Range
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              {categories.map((cat, idx) => (
                <li key={idx} className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                  <span className="w-1 h-1 rounded-full bg-[#B9A77A]" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#B9A77A] font-bold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#B9A77A] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Direct Actions (3 Cols) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#B9A77A] font-bold">
              Commercial Desk
            </h4>

            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B9A77A] shrink-0 mt-0.5" />
                <span>{siteConfig.address.fullAddress}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B9A77A] shrink-0" />
                <span>{siteConfig.email}</span>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={`tel:${siteConfig.phoneRaw || '+919220414600'}`}
                className="flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#252525] text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider border border-[#2A2A2A] transition-all shadow-md"
              >
                <Phone className="w-3.5 h-3.5 text-[#B9A77A]" />
                <span>Call Us</span>
              </a>

              <a
                href={getWhatsAppLink(siteConfig.defaultMessages.generalInquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-black py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Connect on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 font-mono gap-4 pt-2">
          <p>© {new Date().getFullYear()} PRESIMENT by President Men's Wear. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span>Gandhi Nagar, Delhi - 110031</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
