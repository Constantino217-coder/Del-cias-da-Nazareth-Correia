export type DataSourceMode = 'provisional' | 'supabase';

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  imageAlt: string;
  displayOrder: number;
  isActive: boolean;
  isProvisional: boolean;
}

export interface Product {
  id: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  servingOptions: string[];
  leadTimeNotice: string;
  priceCents: number | null;
  currency: string;
  imageUrl: string | null;
  imageAlt: string;
  isFeatured: boolean;
  isActive: boolean;
  isProvisional: boolean;
}

export interface GalleryItem {
  id: string;
  categorySlug: string;
  categoryName: string;
  title: string;
  occasion: string;
  imageUrl: string;
  altText: string;
  displayOrder: number;
  isProvisional: boolean;
}

export interface Promotion {
  id: string;
  title: string;
  summary: string;
  details: string;
  imageUrl: string | null;
  validFrom: string | null;
  validUntil: string | null;
  isActive: boolean;
  isProvisional: boolean;
}

export interface BrandSettings {
  brandName: string;
  shortWordmark: string;
  tagline: string;
  whatsappNumber: string | null;
  contactEmail: string | null;
  locationLabel: string | null;
  serviceHours: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  logoUrl: string | null;
}

export interface InquiryPayload {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  category: string;
  servings: string;
  message: string;
}

export interface ValidationErrors {
  [field: string]: string;
}
