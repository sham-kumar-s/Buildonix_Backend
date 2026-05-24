import { Schema, model, type Document } from "mongoose";

export interface IFaq extends Document {
  question: string;
  answer: string;
  category: string;
  order: number;
  isPublished: boolean;
}

const faqSchema = new Schema<IFaq>({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  category: { type: String, default: "general", index: true },
  order: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true, index: true },
}, { timestamps: true });

export const Faq = model<IFaq>("Faq", faqSchema);