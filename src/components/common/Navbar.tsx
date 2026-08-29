import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link as RouterLink } from 'react-router-dom';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { getWhatsAppLink } from '../../utils/whatsapp';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collection', href: '#collections', route: '/collections' },
    { name: 'Showroom', href: '#showroom', route: '/about' },
    { name: 'Stock Unit', href: '#stock', route: '/about' },
    { name: 'About Us', href: '#about', route: '/about' },
    { name: 'Contact', href: '#contact', route: '/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: { href: string; route: string }) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const targetElement = document.querySelector(item.href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    } else {
      setMobileMenuOpen(false);
      navigate(`/${item.href}`);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 py-3 px-4 sm:px-6 md:px-10 ${
          isScrolled ? 'top-1 bg-black/90 backdrop-blur-xl border-b border-[#2A2A2A]' : 'top-0'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo Image (Clean without ESTD text) */}
          <RouterLink
            to="/"
            className="flex items-center gap-3 group z-50 focus:outline-none"
          >
            <div className="relative bg-white/95 p-1 rounded-xl shadow-lg border border-white/20 overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300">
              <img
                src="/presiment-logo.png"
                alt="PRESIMENT Logo"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-bold tracking-[0.2em] text-lg sm:text-xl text-white group-hover:text-[#DEDBC8] transition-colors leading-none">
                {siteConfig.brandName}
              </span>
            </div>
          </RouterLink>

          {/* Desktop Floating Pill Navbar (Original Dark Style) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#101010]/90 backdrop-blur-xl border border-[#2A2A2A] rounded-full px-5 py-2 shadow-2xl shadow-black/80">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Navbar Right Actions (Direct Call + WhatsApp CTA + Mobile Toggle) */}
          <div className="flex items-center gap-2.5">
            {/* Direct Call Button (No Phone Number Text) */}
            <a
              href={`tel:${siteConfig.phoneRaw || '+919220414600'}`}
              className="hidden sm:inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#212121] text-[#E1E0CC] hover:text-white px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-[#2A2A2A] hover:border-[#DEDBC8]/40 transition-all duration-300 active:scale-95 shadow-md"
              title="Call Commercial Desk"
            >
              <Phone className="w-3.5 h-3.5 text-[#B9A77A]" />
              <span>Call Us</span>
            </a>

            {/* Direct WhatsApp CTA */}
            <a
              href={getWhatsAppLink(siteConfig.defaultMessages.generalInquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 shadow-lg shadow-[#DEDBC8]/10"
            >
              <MessageCircle className="w-4 h-4 text-black" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden z-50 p-2.5 rounded-full bg-[#101010] border border-[#2A2A2A] text-[#E1E0CC] hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu Overlay (Original Dark Style) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 lg:hidden animate-fade-in">
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#2A2A2A]">
              <img src="/presiment-logo.png" alt="PRESIMENT" className="h-10 w-auto bg-white p-1 rounded-lg" />
              <div className="flex flex-col">
                <span className="font-bold text-white tracking-widest text-lg leading-none">PRESIMENT</span>
              </div>
            </div>

            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#B9A77A]">
              Navigation
            </span>
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="text-2xl sm:text-3xl font-bold text-white hover:text-[#DEDBC8] tracking-tight transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="pt-8 border-t border-[#2A2A2A] space-y-3">
            <div className="flex flex-col text-xs text-gray-400 space-y-1 font-mono mb-2">
              <span>{siteConfig.businessDescriptor}</span>
              <span>MOQ: {siteConfig.moq}</span>
              <span>{siteConfig.email}</span>
            </div>

            {/* Mobile Direct Call Button */}
            <a
              href={`tel:${siteConfig.phoneRaw || '+919220414600'}`}
              className="flex items-center justify-center gap-2 bg-[#1A1A1A] border border-[#2A2A2A] text-white w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider hover:border-[#DEDBC8]"
            >
              <Phone className="w-4 h-4 text-[#B9A77A]" />
              <span>Call Us</span>
            </a>

            {/* Mobile WhatsApp Button */}
            <a
              href={getWhatsAppLink(siteConfig.defaultMessages.generalInquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-black w-full py-4 rounded-full font-bold text-sm uppercase tracking-wider"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
