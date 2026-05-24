import { z } from "zod";
import { crudRouter } from "../../utils/crudFactory";
import { Testimonial } from "./testimonials.model";

const create = z.object({
  name: z.string().min(2), role: z.string().optional(), company: z.string().optional(),
  quote: z.string().min(10), rating: z.number().min(1).max(5).default(5),
  avatar: z.object({ url: z.string().url(), publicId: z.string() }).optional(),
  videoUrl: z.string().url().optional(), isPublished: z.boolean().default(true), order: z.number().default(0),
});
export const testimonialRoutes = crudRouter({
  model: Testimonial, createSchema: create, updateSchema: create.partial(),
  searchFields: ["name", "company", "quote"], lookupField: "_id",
});