import { z } from "zod";

const media = z.object({ url: z.string().url(), publicId: z.string(), alt: z.string().optional(), width: z.number().optional(), height: z.number().optional() });

export const createServiceDto = z.object({
  title: z.string().min(2).max(160),
  slug: z.string().optional(),
  shortDescription: z.string().min(10).max(300),
  description: z.string().min(20),
  icon: z.string().optional(),
  coverImage: media.optional(),
  gallery: z.array(media).default([]),
  benefits: z.array(z.object({ title: z.string(), description: z.string() })).default([]),
  process: z.array(z.object({ step: z.number(), title: z.string(), description: z.string() })).default([]),
  industries: z.array(z.string()).default([]),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  order: z.number().default(0),
  seo: z.record(z.unknown()).optional(),
});
export const updateServiceDto = createServiceDto.partial();