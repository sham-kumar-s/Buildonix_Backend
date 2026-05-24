export interface MediaImage { url: string; publicId: string; alt?: string; width?: number; height?: number }
export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  ogImage?: MediaImage;
  canonicalUrl?: string;
  schema?: Record<string, unknown>;
}