import { Schema, model, type Document, type Model } from "mongoose";

export interface IClient extends Document {
  clientId: string; // CLI-xxxxxxxx
  name?: string;
  email: string; // unique, indexed
  sources: string[]; // where they came from (e.g., "feedback", "enquiry", "contact")
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const clientSchema = new Schema<IClient>(
  {
    clientId: { type: String, required: true, unique: true, index: true },
    name: { type: String, sparse: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    sources: { type: [String], default: [] },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export const Client: Model<IClient> = model<IClient>("Client", clientSchema);
