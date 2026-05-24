import { Schema, model, type Document } from "mongoose";

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost";

export interface ILead extends Document {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
  source?: string;
  status: LeadStatus;
  notes?: string;
}

const leadSchema = new Schema<ILead>({
  name: { type: String, required: true },
  email: { type: String, required: true, index: true },
  phone: String,
  company: String,
  service: String,
  message: { type: String, required: true },
  source: { type: String, default: "website" },
  status: { type: String, enum: ["new", "contacted", "qualified", "won", "lost"], default: "new", index: true },
  notes: String,
}, { timestamps: true });

export const Lead = model<ILead>("Lead", leadSchema);