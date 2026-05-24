import { Schema, model, type Document } from "mongoose";
import type { SeoFields } from "../../types/common";

export interface ISeo extends Document, SeoFields {
  pageKey: string;
}

const seoSchema = new Schema<ISeo>({
  pageKey: { type: String, required: true, unique: true, index: true },
  metaTitle: String,
  metaDescription: String,
  keywords: [String],
  ogImage: { url: String, publicId: String, alt: String },
  canonicalUrl: String,
  schema: Schema.Types.Mixed,
}, { timestamps: true });

export const Seo = model<ISeo>("Seo", seoSchema);