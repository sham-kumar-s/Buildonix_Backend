import { Schema, model, type Document } from "mongoose";
import type { MediaImage, SeoFields } from "../../types/common";
import { toSlug } from "../../utils/slug";

export interface IProject extends Document {
  title: string;
  slug: string;
  category: string;
  client?: string;
  location?: string;
  completedAt?: Date;
  summary: string;
  description: string;
  coverImage?: MediaImage;
  gallery: MediaImage[];
  beforeImage?: MediaImage;
  afterImage?: MediaImage;
  materials: string[];
  area?: string;
  duration?: string;
  testimonialId?: Schema.Types.ObjectId;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  seo?: SeoFields;
}

const media = new Schema<MediaImage>({ url: String, publicId: String, alt: String, width: Number, height: Number }, { _id: false });

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  category: { type: String, required: true, index: true },
  client: String,
  location: String,
  completedAt: Date,
  summary: { type: String, required: true },
  description: { type: String, required: true },
  coverImage: media,
  gallery: [media],
  beforeImage: media,
  afterImage: media,
  materials: [String],
  area: String,
  duration: String,
  testimonialId: { type: Schema.Types.ObjectId, ref: "Testimonial" },
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: true, index: true },
  order: { type: Number, default: 0 },
  seo: Schema.Types.Mixed,
}, { timestamps: true });

projectSchema.pre("validate", function (next) {
  if (!this.slug && this.title) this.slug = toSlug(this.title);
  next();
});

export const Project = model<IProject>("Project", projectSchema);