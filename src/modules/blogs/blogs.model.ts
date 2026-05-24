import { Schema, model, type Document } from "mongoose";
import type { MediaImage, SeoFields } from "../../types/common";
import { toSlug } from "../../utils/slug";

export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: MediaImage;
  author: { name: string; avatar?: MediaImage; bio?: string };
  tags: string[];
  category: string;
  readingTime: number;
  isPublished: boolean;
  publishedAt?: Date;
  seo?: SeoFields;
}
const media = new Schema<MediaImage>({ url: String, publicId: String, alt: String, width: Number, height: Number }, { _id: false });

const blogSchema = new Schema<IBlog>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: media,
  author: { name: { type: String, required: true }, avatar: media, bio: String },
  tags: { type: [String], index: true },
  category: { type: String, index: true },
  readingTime: { type: Number, default: 5 },
  isPublished: { type: Boolean, default: true, index: true },
  publishedAt: { type: Date, default: Date.now, index: true },
  seo: Schema.Types.Mixed,
}, { timestamps: true });

blogSchema.pre("validate", function (next) {
  if (!this.slug && this.title) this.slug = toSlug(this.title);
  next();
});

export const Blog = model<IBlog>("Blog", blogSchema);