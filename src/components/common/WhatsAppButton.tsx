import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppLink, getProductWhatsAppLink } from '../../utils/whatsapp';

interface WhatsAppButtonProps {
  message?: string;
  productName?: string;
  productCode?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp-emerald' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
  showIcon?: boolean;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  productName,
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  showIcon = true,
  iconPosition = 'right',
  fullWidth = false,
}) => {
  const targetUrl =
    productName
      ? getProductWhatsAppLink(productName)
      : getWhatsAppLink(message);

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black font-semibold shadow-lg shadow-[#DEDBC8]/10 hover:shadow-[#DEDBC8]/20 border border-[#DEDBC8]';
      case 'whatsapp-emerald':
        return 'bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold shadow-lg shadow-[#25D366]/20 border border-[#25D366]';
      case 'secondary':
        return 'bg-[#1A1A1A] hover:bg-[#212121] text-[#E1E0CC] border border-[#2A2A2A] hover:border-[#DEDBC8]/40';
      case 'outline':
        return 'bg-transparent text-[#DEDBC8] border border-[#DEDBC8]/40 hover:border-[#DEDBC8] hover:bg-[#DEDBC8]/10';
      case 'minimal':
        return 'bg-transparent text-[#DEDBC8] hover:text-white underline underline-offset-4 decoration-[#B9A77A]/60 p-0';
      default:
        return 'bg-[#DEDBC8] text-black';
    }
  };

  const getSizeStyles = () => {
    if (variant === 'minimal') return '';
    switch (size) {
      case 'sm':
        return 'px-4 py-2 text-xs tracking-wider uppercase';
      case 'lg':
        return 'px-8 py-4 text-sm font-bold tracking-widest uppercase';
      case 'md':
      default:
        return 'px-6 py-3 text-xs md:text-sm font-semibold tracking-wider uppercase';
    }
  };

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full transition-all duration-300 transform active:scale-95 group ${getVariantStyles()} ${getSizeStyles()} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {showIcon && iconPosition === 'left' && (
        <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
      )}
      <span>{children || 'Connect on WhatsApp'}</span>
      {showIcon && iconPosition === 'right' && (
        variant === 'whatsapp-emerald' ? (
          <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
        ) : (
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        )
      )}
    </a>
  );
};
