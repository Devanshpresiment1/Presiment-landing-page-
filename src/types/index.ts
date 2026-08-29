export type ProductCategory = 
  | 'All'
  | 'Kurta Sets'
  | 'Indo-Western'
  | 'Sherwanis'
  | 'Nehru Jackets'
  | 'Festive Wear'
  | 'Contemporary Ethnic Wear';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  secondaryImages?: string[];
  description: string;
  productCode: string;
  featured?: boolean;
  fabric?: string;
  fit?: string;
  details?: string[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  category: string;
  publishedDate: string;
  content: string;
  readingTime?: string;
  featured?: boolean;
}

export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  businessDescriptor: string;
  whatsappNumber: string; // E.g. '919876543210'
  whatsappDisplayNumber: string;
  phone: string;
  phoneRaw?: string;
  email: string;
  address: {
    city: string;
    state: string;
    country: string;
    fullAddress: string;
  };
  socials: {
    instagram?: string;
    linkedin?: string;
    facebook?: string;
  };
  placeholders: {
    foundingYear: string;
    manufacturingLocation: string;
    yearsOfExperience: string;
    brandStory: string;
  };
  defaultMessages: {
    generalInquiry: string;
    productInquiry: (productName: string) => string;
    catalogueRequest: string;
    bulkOrder: string;
  };
}
