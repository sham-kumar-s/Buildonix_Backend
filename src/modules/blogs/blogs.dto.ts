import { z } from "zod";
const media = z.object({ url: z.string().url(), publicId: z.string(), alt: z.string().optional(), width: z.number().optional(), height: z.number().optional() });

export const createBlogDto = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  coverImage: media.optional(),
  author: z.object({ name: z.string(), avatar: media.optional(), bio: z.string().optional() }),
  tags: z.array(z.string()).default([]),
  category: z.string().default("General"),
  readingTime: z.number().default(5),
  isPublished: z.boolean().default(true),
  publishedAt: z.coerce.date().optional(),
  seo: z.record(z.unknown()).optional(),
});
export const updateBlogDto = createBlogDto.partial();