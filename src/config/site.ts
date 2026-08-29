import { SiteConfig } from '../types';

export interface ExtendedSiteConfig extends SiteConfig {
  founder: string;
  moq: string;
}

export const siteConfig: ExtendedSiteConfig = {
  brandName: 'PRESIMENT',
  brandTagline: "Complete Men's Ethnic Wear & Suiting Unit",
  businessDescriptor: "Manufacturing & Wholesale Unit Established 1995 | Gandhi Nagar, Delhi",
  founder: 'Parmod Kumar Jain',
  moq: '20 Pieces',
  
  // Official Business Contact
  whatsappNumber: '919220414600',
  whatsappDisplayNumber: '+91 92204 14600',
  
  phone: '+91 92204 14600',
  phoneRaw: '+919220414600',
  email: 'presiment3@gmail.com',
  
  address: {
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    fullAddress: 'X/364, Gali No. 7, Ram Nagar, Chand Mohalla, Gandhi Nagar, Delhi - 110031',
  },
  
  socials: {
    instagram: 'https://www.instagram.com/presiment_suits/',
    facebook: 'https://www.facebook.com/presiment.suits',
  },
  
  placeholders: {
    foundingYear: '1995',
    manufacturingLocation: 'Gandhi Nagar, Delhi',
    yearsOfExperience: '30+ Years',
    brandStory: 'PRESIMENT by President Men\'s Wear is a premier manufacturing and wholesale unit established by Parmod Kumar Jain in 1995. Built on three decades of craftsmanship excellence, we specialize in Men\'s Coat Suits, Blazers, Modi Jackets, Indo Western, and Contemporary Ethnic Wear. Using top-tier mill-grade and imported fabrics, we deliver superior stitching and accessories to retailers and wholesalers across all major Indian cities.',
  },
  
  defaultMessages: {
    generalInquiry: "Hi PRESIMENT team, I visited your website and would like to inquire about your Men's Suit, Blazer, and Modi Jacket wholesale range & MOQ requirements.",
    productInquiry: (productName: string) => 
      `Hi PRESIMENT team, I am interested in ${productName}. Please share catalogue details, fabric options, and wholesale pricing for 20+ piece MOQ.`,
    catalogueRequest: "Hi PRESIMENT team, please send your latest Wholesale Catalogue for Suits, Blazers, and Modi Jackets.",
    bulkOrder: "Hi PRESIMENT team, I would like to discuss a bulk wholesale order for our retail store.",
  },
};
