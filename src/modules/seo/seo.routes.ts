import { z } from "zod";
import { crudRouter } from "../../utils/crudFactory";
import { Seo } from "./seo.model";

const create = z.object({
  pageKey: z.string().min(1),
  metaTitle: z.string().max(70).optional(),
  metaDescription: z.string().max(200).optional(),
  keywords: z.array(z.string()).default([]),
  ogImage: z.object({ url: z.string().url(), publicId: z.string(), alt: z.string().optional() }).optional(),
  canonicalUrl: z.string().url().optional(),
  schema: z.record(z.unknown()).optional(),
});
export const seoRoutes = crudRouter({
  model: Seo, createSchema: create, updateSchema: create.partial(),
  searchFields: ["pageKey", "metaTitle"], lookupField: "_id",
});