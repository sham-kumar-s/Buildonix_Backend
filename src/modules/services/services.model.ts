import { Schema, model, type Document } from "mongoose";
import type { MediaImage, SeoFields } from "../../types/common";
import { toSlug } from "../../utils/slug";

export interface IService extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon?: string;
  coverImage?: MediaImage;
  gallery: MediaImage[];
  benefits: { title: string; description: string }[];
  process: { step: number; title: string; description: string }[];
  industries: string[];
  faqs: { question: string; answer: string }[];
  relatedServices: Schema.Types.ObjectId[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  seo?: SeoFields;
}

const mediaSchema = new Schema<MediaImage>({ url: String, publicId: String, alt: String, width: Number, height: Number }, { _id: false });

const serviceSchema = new Schema<IService>({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  shortDescription: { type: String, required: true },
  description: { type: String, required: true },
  icon: String,
  coverImage: mediaSchema,
  gallery: [mediaSchema],
  benefits: [{ title: String, description: String, _id: false }],
  process: [{ step: Number, title: String, description: String, _id: false }],
  industries: [String],
  faqs: [{ question: String, answer: String, _id: false }],
  relatedServices: [{ type: Schema.Types.ObjectId, ref: "Service" }],
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: true, index: true },
  order: { type: Number, default: 0 },
  seo: { type: Schema.Types.Mixed },
}, { timestamps: true });

serviceSchema.pre("validate", function (next) {
  if (!this.slug && this.title) this.slug = toSlug(this.title);
  next();
});

export const Service = model<IService>("Service", serviceSchema);