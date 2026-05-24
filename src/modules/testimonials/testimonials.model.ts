import { Schema, model, type Document } from "mongoose";
import type { MediaImage } from "../../types/common";

export interface ITestimonial extends Document {
  name: string;
  role?: string;
  company?: string;
  quote: string;
  rating: number;
  avatar?: MediaImage;
  videoUrl?: string;
  isPublished: boolean;
  order: number;
}
const media = new Schema<MediaImage>({ url: String, publicId: String, alt: String }, { _id: false });

const testimonialSchema = new Schema<ITestimonial>({
  name: { type: String, required: true },
  role: String,
  company: String,
  quote: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  avatar: media,
  videoUrl: String,
  isPublished: { type: Boolean, default: true, index: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export const Testimonial = model<ITestimonial>("Testimonial", testimonialSchema);