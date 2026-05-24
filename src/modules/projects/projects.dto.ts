import { z } from "zod";
const media = z.object({ url: z.string().url(), publicId: z.string(), alt: z.string().optional(), width: z.number().optional(), height: z.number().optional() });

export const createProjectDto = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  category: z.string().min(2),
  client: z.string().optional(),
  location: z.string().optional(),
  completedAt: z.coerce.date().optional(),
  summary: z.string().min(10),
  description: z.string().min(20),
  coverImage: media.optional(),
  gallery: z.array(media).default([]),
  beforeImage: media.optional(),
  afterImage: media.optional(),
  materials: z.array(z.string()).default([]),
  area: z.string().optional(),
  duration: z.string().optional(),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  order: z.number().default(0),
  seo: z.record(z.unknown()).optional(),
});
export const updateProjectDto = createProjectDto.partial();