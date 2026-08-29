import { siteConfig } from '../config/site';

/**
 * Generates a clean, encoded wa.me link for WhatsApp.
 * Accepts optional custom message or defaults to siteConfig general inquiry.
 */
export const getWhatsAppLink = (customMessage?: string): string => {
  const message = customMessage || siteConfig.defaultMessages.generalInquiry;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
};

/**
 * Generates a WhatsApp product inquiry link for a specific design/code.
 */
export const getProductWhatsAppLink = (productName: string): string => {
  const message = siteConfig.defaultMessages.productInquiry(productName);
  return getWhatsAppLink(message);
};
