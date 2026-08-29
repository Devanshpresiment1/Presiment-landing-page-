import React, { useEffect } from 'react';
import { X, ShieldCheck, Truck, Clock } from 'lucide-react';
import { Product } from '../../types';
import { WhatsAppButton } from './WhatsAppButton';
import { siteConfig } from '../../config/site';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (product) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fade-in">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-[#F7F6F0] border border-black/15 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col md:grid md:grid-cols-2">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white text-[#1A181C] hover:text-[#8C733E] border border-black/15 transition-colors focus:outline-none shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Column */}
        <div className="relative bg-gray-100 aspect-[3/4] md:aspect-auto overflow-hidden group">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:hidden" />
        </div>

        {/* Details Column (Crisp High-Contrast Dark Text) */}
        <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[50vh] md:max-h-none bg-[#F7F6F0]">
          <div className="space-y-4">
            {/* Product Title */}
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A181C] tracking-tight leading-snug">
              {product.name}
            </h2>

            {/* Description */}
            <p className="text-sm text-[#38343C] font-normal leading-relaxed">
              {product.description}
            </p>

            {/* Fabric & Fit Specs */}
            <div className="space-y-2 pt-2 border-t border-black/10 text-xs">
              {product.fabric && (
                <div className="flex items-center justify-between py-1.5 border-b border-black/10">
                  <span className="font-mono text-[#524E58] uppercase tracking-wider">Fabric Specification:</span>
                  <span className="text-[#1A181C] font-semibold text-right">Imported Fabric Use</span>
                </div>
              )}
              {product.fit && (
                <div className="flex items-center justify-between py-1.5 border-b border-black/10">
                  <span className="font-mono text-[#524E58] uppercase tracking-wider">Master Fit:</span>
                  <span className="text-[#1A181C] font-semibold text-right">{product.fit}</span>
                </div>
              )}
              <div className="flex items-center justify-between py-1.5 border-b border-black/10">
                <span className="font-mono text-[#524E58] uppercase tracking-wider">Minimum Order:</span>
                <span className="text-[#8C733E] font-bold text-right">{siteConfig.moq}</span>
              </div>
            </div>

            {/* Feature Bullets */}
            {product.details && product.details.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C733E] font-bold">
                  B2B Specifications:
                </span>
                <ul className="space-y-1.5 text-xs text-[#38343C]">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8C733E] shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Area */}
          <div className="space-y-3 pt-4 border-t border-black/10">
            <WhatsAppButton
              productName={product.name}
              variant="primary"
              size="md"
              fullWidth
            >
              Enquire on WhatsApp
            </WhatsAppButton>

            <div className="flex items-center justify-around text-[10px] font-mono text-[#524E58] pt-2">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E]" />
                Quality Audited
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#8C733E]" />
                Pan-India Supply
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#8C733E]" />
                Direct Desk
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
