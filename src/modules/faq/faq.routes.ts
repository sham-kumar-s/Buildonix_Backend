import { z } from "zod";
import { crudRouter } from "../../utils/crudFactory";
import { Faq } from "./faq.model";

const create = z.object({
  question: z.string().min(5), answer: z.string().min(5),
  category: z.string().default("general"), order: z.number().default(0),
  isPublished: z.boolean().default(true),
});
export const faqRoutes = crudRouter({
  model: Faq, createSchema: create, updateSchema: create.partial(),
  searchFields: ["question", "answer", "category"], lookupField: "_id",
});